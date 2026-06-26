(function() {
    const video = document.getElementById('wildlifeVideo');
    const wrapper = document.getElementById('videoWrapper');
    const toggleBtn = document.getElementById('toggleBtn');
    const uploadInput = document.getElementById('videoUpload');
    const fileNameDisplay = document.getElementById('fileName');

    let isHidden = false;

    function updateButtonLabel() {
        if (isHidden) {
            toggleBtn.textContent = '▶️ Show & Play';
        } else {
            if (video.paused) {
                toggleBtn.textContent = '▶️ Play & Hide';
            } else {
                toggleBtn.textContent = '⏸️ Pause & Hide';
            }
        }
    }

    function handleToggle() {
        if (isHidden) {
            wrapper.classList.remove('hidden-video');
            isHidden = false;
            if (video.paused) {
                video.play().catch(err => {
                    console.warn('Play request was blocked:', err);
                });
            }
        } else {
            if (video.paused) {
                video.play().catch(err => {
                    console.warn('Could not play video:', err);
                });
            }
            wrapper.classList.add('hidden-video');
            isHidden = true;
        }
        updateButtonLabel();
    }

    function onPlayStateChange() {
        if (!isHidden) {
            updateButtonLabel();
        }
    }

    function handleVideoUpload(event) {
        const file = event.target.files[0];
        if (file) {
            fileNameDisplay.textContent = file.name;

            const fileURL = URL.createObjectURL(file);
            video.src = fileURL;

            if (isHidden) {
                wrapper.classList.remove('hidden-video');
                isHidden = false;
            }

            video.load();
            video.play().catch(err => {
                console.warn('Autoplay blocked for uploaded video:', err);
            });

            updateButtonLabel();
        }
    }

    toggleBtn.addEventListener('click', handleToggle);

    video.addEventListener('play', onPlayStateChange);
    video.addEventListener('pause', onPlayStateChange);
    video.addEventListener('ended', onPlayStateChange);

    uploadInput.addEventListener('change', handleVideoUpload);

    updateButtonLabel();

    video.addEventListener('error', function() {
        console.warn('Video could not be loaded. Check wildlife.mp4 path or uploaded file.');
    });

    video.addEventListener('loadstart', function() {
        const currentSrc = video.src;
        if (currentSrc && currentSrc.startsWith('blob:')) {
            URL.revokeObjectURL(currentSrc);
        }
    });
})();