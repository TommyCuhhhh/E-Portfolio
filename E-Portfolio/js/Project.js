                (function(){
                    function createImageOverlay(img) {
                        const overlay = document.createElement('div');
                        Object.assign(overlay.style, {
                            position: 'fixed',
                            inset: '0',
                            background: 'rgba(0,0,0,0.85)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: '9999',
                            cursor: 'zoom-out'
                        });
                        overlay.tabIndex = 0;

                        const large = document.createElement('img');
                        large.src = img.src;
                        large.alt = img.alt || '';
                        Object.assign(large.style, {
                            maxWidth: '95%',
                            maxHeight: '95%',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
                            borderRadius: '6px',
                            cursor: 'auto'
                        });

                        overlay.appendChild(large);

                        function close() {
                            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
                            document.removeEventListener('keydown', onKey);
                        }
                        function onKey(e) {
                            if (e.key === 'Escape') close();
                        }

                        overlay.addEventListener('click', function (e) {
                            if (e.target === overlay) close();
                        });
                        document.addEventListener('keydown', onKey);
                        document.body.appendChild(overlay);
                        overlay.focus();
                    }

                    // Get all project images
                    const allImages = document.querySelectorAll('[id^="project-img"]');
                    allImages.forEach(img => {
                        img.addEventListener('click', function () {
                            createImageOverlay(img);
                        });
                    });
                })();
           