function createPartTwoFluid(canvas, image) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const vertex = `
    attribute vec2 position;
    varying vec2 uv;
    void main() {
      uv = position * .5 + .5;
      gl_Position = vec4(position, 0., 1.);
    }
  `;
  const flow = `
    precision highp float;
    varying vec2 uv;
    uniform sampler2D previous;
    uniform float dt, time, beat;

    vec2 swirl(vec2 p, vec2 center, float size) {
      vec2 d = p - center;
      return vec2(-d.y, d.x) * exp(-dot(d, d) / size);
    }

    void main() {
      vec2 a = vec2(.34 + .12 * sin(time * .46), .56 + .14 * cos(time * .41));
      vec2 b = vec2(.67 + .11 * cos(time * .58), .42 + .13 * sin(time * .67));
      vec2 velocity = 1.55 * swirl(uv, a, .09) - 1.4 * swirl(uv, b, .075);
      vec2 origin = vec2(.43 + .18 * cos(time * .7), .45 + .15 * sin(time * .51));
      vec2 d = uv - origin;
      velocity += beat * d * exp(-dot(d,d) * 30.) * 4.5;
      vec2 back = clamp(uv - velocity * dt, 0., 1.);
      vec2 offset = (texture2D(previous, back).rg - vec2(128. / 255.)) * .52;
      float rim = 1. - smoothstep(.33, .51, length(uv - .5));
      offset = (offset * exp(-dt * 1.25) - velocity * min(dt, .035) * .9) * mix(.95, 1., rim);
      gl_FragColor = vec4(clamp(offset / .52 + vec2(128. / 255.), 0., 1.), 0., 1.);
    }
  `;
  const display = `
    precision mediump float;
    varying vec2 uv;
    uniform sampler2D displacement, artwork;
    uniform float time, beat;
    void main() {
      vec2 d = (texture2D(displacement, uv).rg - vec2(128. / 255.)) * .52;
      vec2 p = clamp(uv + d, 0., 1.);
      vec3 color = texture2D(artwork, p).rgb;
      float focus = length(uv - vec2(.43 + .18 * cos(time * .7), .45 + .15 * sin(time * .51)));
      float sheen = smoothstep(.008, .10, length(d));
      color += vec3(.032, .09, .071) * sheen;
      color += vec3(.048, .13, .10) * beat * exp(-focus * focus * 18.);
      gl_FragColor = vec4(color, 1.);
    }
  `;

  function compile(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  function program(fragment, uniforms) {
    const result = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER, vertex);
    const fs = compile(gl.FRAGMENT_SHADER, fragment);
    gl.attachShader(result, vs);
    gl.attachShader(result, fs);
    gl.bindAttribLocation(result, 0, "position");
    gl.linkProgram(result);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(result, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(result));
    }
    return {
      program: result,
      uniforms: Object.fromEntries(uniforms.map(name => [name, gl.getUniformLocation(result, name)]))
    };
  }

  function texture(unit) {
    const result = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, result);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return result;
  }

  try {
    const size = 256;
    const step = program(flow, ["previous", "dt", "time", "beat"]);
    const draw = program(display, ["displacement", "artwork", "time", "beat"]);
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const artwork = texture(1);
    let artworkSource = "";
    function uploadArtwork() {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, artwork);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      } catch {
        return false;
      } finally {
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      }
      if (gl.getError() !== gl.NO_ERROR) return false;
      artworkSource = image.currentSrc;
      return true;
    }
    if (!uploadArtwork()) return null;

    const fields = [0, 1].map(() => {
      const field = texture(0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      const frame = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error("Fluid framebuffer unavailable");
      }
      gl.clearColor(128 / 255, 128 / 255, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { field, frame };
    });
    let current = 0;
    return (dt, time, beat) => {
      if (gl.isContextLost() || (artworkSource !== image.currentSrc && !uploadArtwork())) return false;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fields[current].field);
      current = 1 - current;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fields[current].frame);
      gl.viewport(0, 0, size, size);
      gl.useProgram(step.program);
      gl.uniform1i(step.uniforms.previous, 0);
      gl.uniform1f(step.uniforms.dt, dt);
      gl.uniform1f(step.uniforms.time, time);
      gl.uniform1f(step.uniforms.beat, beat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, fields[current].field);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, artwork);
      gl.useProgram(draw.program);
      gl.uniform1i(draw.uniforms.displacement, 0);
      gl.uniform1i(draw.uniforms.artwork, 1);
      gl.uniform1f(draw.uniforms.time, time);
      gl.uniform1f(draw.uniforms.beat, beat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    };
  } catch {
    return null;
  }
}
