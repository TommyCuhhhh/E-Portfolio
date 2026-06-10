
                (function(){
                    const buttons = document.querySelectorAll('.skill-button');
                    const modal = document.getElementById('skill-modal');
                    const titleEl = document.getElementById('skill-modal-title');
                    const descEl = document.getElementById('skill-modal-desc');
                    const closeBtn = document.getElementById('skill-modal-close');

                    buttons.forEach(btn => {
                        btn.addEventListener('click', () => {
                            titleEl.textContent = btn.dataset.title || '';
                            descEl.textContent = btn.dataset.desc || '';
                            modal.style.display = 'flex';
                            // move focus for accessibility
                            closeBtn.focus();
                        });
                    });

                    closeBtn.addEventListener('click', () => modal.style.display = 'none');

                    modal.addEventListener('click', (e) => {
                        if (e.target === modal) modal.style.display = 'none';
                    });

                    document.addEventListener('keydown', (e) => {
                        if (e.key === 'Escape') modal.style.display = 'none';
                    });
                })();
                