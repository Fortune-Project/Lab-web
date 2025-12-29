        document.addEventListener('DOMContentLoaded', function() {
            console.log('Скрипт загружен');

            // 1. Выделение разделов при выборе пункта меню
            const navLinks = document.querySelectorAll('.nav-link');
            let currentHighlightedSection = null;

            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('Клик по меню:', this.getAttribute('href'));
                    
                    const targetId = this.getAttribute('href').substring(1);
                    const targetSection = document.getElementById(targetId);
                    
                    if (targetSection) {
                        console.log('Найден раздел:', targetId);
                        
                        // Убираем выделение с предыдущего раздела
                        if (currentHighlightedSection) {
                            currentHighlightedSection.classList.remove('section-highlighted');
                            console.log('Убрано выделение с предыдущего раздела');
                        }
                        
                        // Добавляем выделение новому разделу
                        targetSection.classList.add('section-highlighted');
                        currentHighlightedSection = targetSection;
                        console.log('Добавлено выделение разделу:', targetId);
                        
                        // Плавная прокрутка к разделу
                        targetSection.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        console.log('Раздел не найден:', targetId);
                    }
                });
            });

            // 2. Выделение столбцов таблицы
            const tableHeaders = document.querySelectorAll('th[data-column]');
            let currentHighlightedColumn = null;

            tableHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    const columnIndex = this.getAttribute('data-column');
                    console.log('Клик по столбцу:', columnIndex);
                    
                    const table = this.closest('table');
                    const rows = table.querySelectorAll('tbody tr');
                    
                    // Если уже выделен этот столбец - снимаем выделение
                    if (currentHighlightedColumn === columnIndex) {
                        console.log('Снимаем выделение со столбца:', columnIndex);
                        rows.forEach(row => {
                            const cells = row.querySelectorAll('td');
                            if (cells[columnIndex]) {
                                cells[columnIndex].classList.remove('column-highlighted');
                            }
                        });
                        currentHighlightedColumn = null;
                    } else {
                        // Снимаем выделение с предыдущего столбца
                        if (currentHighlightedColumn !== null) {
                            console.log('Снимаем выделение с предыдущего столбца:', currentHighlightedColumn);
                            rows.forEach(row => {
                                const cells = row.querySelectorAll('td');
                                if (cells[currentHighlightedColumn]) {
                                    cells[currentHighlightedColumn].classList.remove('column-highlighted');
                                }
                            });
                        }
                        
                        // Добавляем выделение новому столбцу
                        console.log('Добавляем выделение столбцу:', columnIndex);
                        rows.forEach(row => {
                            const cells = row.querySelectorAll('td');
                            if (cells[columnIndex]) {
                                cells[columnIndex].classList.add('column-highlighted');
                            }
                        });
                        currentHighlightedColumn = columnIndex;
                    }
                });
            });

            // 3. Обработка кликов на aside элементы
            const asideElements = document.querySelectorAll('aside');
            const asideModal = new bootstrap.Modal(document.getElementById('asideModal'));
            const modalContent = document.getElementById('modalContent');

            asideElements.forEach(aside => {
                aside.addEventListener('click', function() {
                    const content = this.getAttribute('data-content');
                    console.log('Клик по aside:', content);
                    modalContent.textContent = content;
                    asideModal.show();
                });
            });

            // 4. Обработка формы опроса
            const surveyForm = document.getElementById('surveyForm');
            const formFields = surveyForm.querySelectorAll('input, textarea');
            const resetButton = surveyForm.querySelector('button[type="reset"]');
            const submitButton = surveyForm.querySelector('button[type="submit"]');

            // Обработка сброса формы
            resetButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Кнопка сброса нажата');
                
                if (confirm('Вы уверены, что хотите сбросить все данные формы?')) {
                    // Пользователь подтвердил сброс
                    console.log('Пользователь подтвердил сброс');
                    highlightFormFields('red');
                    setTimeout(() => {
                        surveyForm.reset();
                        removeFormFieldHighlights();
                    }, 1000);
                } else {
                    // Пользователь отменил сброс
                    console.log('Пользователь отменил сброс');
                    highlightFormFields('green');
                    setTimeout(removeFormFieldHighlights, 1000);
                }
            });

            // Обработка отправки формы
            submitButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Кнопка отправки нажата');
                
                // Проверяем валидность формы
                if (surveyForm.checkValidity()) {
                    console.log('Форма валидна');
                    highlightFormFields('blue');
                    
                    setTimeout(() => {
                        alert('Данные успешно отправлены!');
                        removeFormFieldHighlights();
                    }, 1000);
                } else {
                    // Если форма не валидна, показываем стандартные сообщения об ошибках
                    console.log('Форма не валидна');
                    surveyForm.reportValidity();
                }
            });

            // Вспомогательные функции для работы с формой
            function highlightFormFields(color) {
                console.log('Подсветка полей формы цветом:', color);
                formFields.forEach(field => {
                    field.classList.remove('form-field-highlight-red', 'form-field-highlight-green', 'form-field-highlight-blue');
                    switch (color) {
                        case 'red':
                            field.classList.add('form-field-highlight-red');
                            break;
                        case 'green':
                            field.classList.add('form-field-highlight-green');
                            break;
                        case 'blue':
                            field.classList.add('form-field-highlight-blue');
                            break;
                    }
                });
            }

            function removeFormFieldHighlights() {
                console.log('Удаление подсветки полей формы');
                formFields.forEach(field => {
                    field.classList.remove('form-field-highlight-red', 'form-field-highlight-green', 'form-field-highlight-blue');
                });
            }
        });