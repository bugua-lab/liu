/* Hover-to-play inline films: keep BGM on entry, silence BGM once any video plays, preserve paused frame on leave/switch. */
let inlineFilm=null;
let galleryMusic=null;
function enterFilmGallery(){
  if(galleryMusic)return;
  galleryMusic={track:currentTrackIdx,resume:!bgmPlayer.paused&&!bgmPlayer.ended,silenced:false};
}
function silenceGalleryMusic(){
  if(!galleryMusic)return;
  if(!galleryMusic.silenced){
    galleryMusic.resume=galleryMusic.resume||(!bgmPlayer.paused&&!bgmPlayer.ended);
    galleryMusic.silenced=true;
    stopPlayback();
  }else if(!bgmPlayer.paused){
    stopPlayback();
  }
}
function leaveFilmGallery(){
  const previous=galleryMusic;
  galleryMusic=null;
  if(previous?.silenced&&previous.resume&&previous.track===currentTrackIdx&&audioEnabled&&bgmPlayer.paused)
    selectTrack(currentTrackIdx,true);
}
function syncInlineSound(){
  if(!inlineFilm)return;
  const {video,music}=inlineFilm;
  video.muted=!audioEnabled||inlineFilm.blocked;
  if(galleryMusic?.silenced){
    if(!music.paused)stopPlayback();
  }else{
    music.muted=!audioEnabled||(!video.paused&&!video.muted);
  }
}
function stopInlineFilm(){
  if(!inlineFilm)return;
  const {video,music}=inlineFilm;
  inlineFilm=null;
  video.onplaying=video.onpause=video.onerror=null;
  video.pause();
  if(!galleryMusic?.silenced)music.muted=!audioEnabled;
}
function playInlineFilm(video,music){
  if(inlineFilm?.video!==video)stopInlineFilm();
  silenceGalleryMusic();
  const state=inlineFilm={video,music,blocked:false};
  video.onplaying=video.onpause=syncInlineSound;
  video.onerror=()=>{if(inlineFilm===state&&!galleryMusic?.silenced)music.muted=!audioEnabled};
  video.muted=!audioEnabled;
  video.play().catch(error=>{
    if(state!==inlineFilm||error.name!=="NotAllowedError")return;
    state.blocked=true;
    syncInlineSound();
    video.play().catch(()=>{});
  });
}
function toggleInlineFilm(video,music){
  if(video.paused||inlineFilm?.blocked)playInlineFilm(video,music);
  else video.pause();
}
function makeFilmSeek(video){
  const seek=document.createElement("span");
  seek.className="film-seek";
  seek.innerHTML="<span></span>";
  function scrub(e){
    const rect=seek.getBoundingClientRect();
    if(Number.isFinite(video.duration)&&rect.width)
      video.currentTime=video.duration*Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
  }
  seek.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    e.preventDefault();
    seek.setPointerCapture(e.pointerId);scrub(e);
  };
  seek.onpointermove=e=>{if(seek.hasPointerCapture(e.pointerId))scrub(e)};
  seek.onclick=e=>e.stopPropagation();
  return seek;
}
let disposePractice=()=>{};
function bindPracticeFilms(videos,music){
  enterFilmGallery();
  let current=null,frame=0;
  function pauseCurrent(){
    cancelAnimationFrame(frame);
    if(!current)return;
    const {video,tile,seek}=current;
    current=null;
    if(inlineFilm?.video===video)stopInlineFilm();
    else video.pause();
    tile.classList.remove("practice-hot");
    seek.remove();
  }
  function update(){
    if(!current)return;
    const {video,seek}=current;
    if(video.duration>0)seek.style.setProperty("--played",(100*video.currentTime/video.duration)+"%");
    frame=requestAnimationFrame(update);
  }
  videos.forEach((video,index)=>{
    const tile=video.parentElement;
    const seek=makeFilmSeek(video);
    video.removeAttribute("onclick");
    video.controls=false;
    tile.tabIndex=0;tile.setAttribute("role","button");
    tile.setAttribute("aria-label","播放或暂停视频 "+(index+1));
    function activate(){
      if(current?.video===video){
        if(video.paused||inlineFilm?.blocked)playInlineFilm(video,music);
        return;
      }
      pauseCurrent();
      current={video,tile,seek};
      tile.classList.add("practice-hot");
      const pct=video.duration>0?(100*video.currentTime/video.duration)+"%":"0%";
      seek.style.setProperty("--played",pct);
      tile.append(seek);
      if(video.error)video.load();
      playInlineFilm(video,music);
      update();
    }
    tile.onpointerenter=e=>{
      if(e.pointerType==="mouse")activate();
    };
    tile.onpointerleave=e=>{
      if(e.pointerType==="mouse"&&current?.video===video)pauseCurrent();
    };
    tile.onclick=()=>{
      if(current?.video===video){toggleInlineFilm(video,music);return}
      activate();
    };
    tile.onkeydown=e=>{
      if(e.key===" "||e.key==="Enter"){e.preventDefault();if(current?.video===video)toggleInlineFilm(video,music);else activate()}
      else if(current?.video===video&&["ArrowLeft","ArrowRight"].includes(e.key)){
        e.preventDefault();e.stopPropagation();
        video.currentTime=Math.max(0,video.currentTime+(e.key==="ArrowRight"?5:-5));
      }
    };
  });
  disposePractice=()=>{pauseCurrent();leaveFilmGallery();disposePractice=()=>{}};
}
