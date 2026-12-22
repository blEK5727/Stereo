{
    const STATUS = '<span>11:11</span><span class="ic"><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><path d="M8.5 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8.5.5 10.2 10.2 0 0 0 1.3 3.4l1.2 1.2c1.6-1.5 3.7-2.4 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2a6.8 6.8 0 0 0-9.6 0L4.9 7a5.1 5.1 0 0 1 3.6-1.4Zm0 3.4c.5 0 .9.2 1.2.5L8.5 11 7.3 9.5c.3-.3.7-.5 1.2-.5Z"/></svg><svg width="27" height="13" viewBox="0 0 27 13" fill="currentColor"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" opacity=".45"/></svg></span>';
document.querySelector('.statusbar').innerHTML = STATUS + '<div class="island"></div>';
}
// Bridge the existing Feed prototype to the isolated Rooms and Profile prototype.
const phone = document.getElementById('phone');
const frame = document.createElement('iframe');
frame.title = 'Rooms and Profile';
frame.style.cssText = 'position:absolute;inset:0;width:402px;height:874px;border:0;z-index:1000;visibility:hidden';
let ready = false;
let pending = null;

const navigate = route => {
    pending = route;
    if (!ready) return;
    frame.contentWindow.postMessage({ type: 'stereo:navigate', route }, '*');
    // Reveal only after the child renders the requested screen.
};

function onReady() {
    ready = true;
    if (pending) navigate(pending);

}
function hideFrame() {
    frame.style.visibility = 'hidden';
    pending = null;
}
// the Rooms/Profile prototype hands Feed and Discover back to this page
function showTab(tab) {
    hideFrame();
    window.stereoSetTab?.(tab);
}

function onMessage(event) {
    if (event.source !== frame.contentWindow) return;
    if (event.data?.type === 'stereo:ready') onReady();
    if (event.data?.type === 'stereo:navigated' && event.data.route === pending) frame.style.visibility = 'visible';
    if (event.data?.type === 'stereo:feed') showTab('feed');
    if (event.data?.type === 'stereo:discover') showTab('discover');
}

function onTabClick(event) {
    const target = event.target.closest('#tabbar [data-tab="rooms"], #tabbar [data-tab="profile"]');
    if (!target) return;
    event.stopPropagation();
    navigate(target.dataset.tab);
}

window.addEventListener('message', onMessage);
document.addEventListener('click', onTabClick, true);
phone.appendChild(frame);
frame.src = 'rooms-profile/embed.html';