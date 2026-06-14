/* FORM WIZARD JAVA SCRIPT FOR ICE CARIBBEAN CLONE */

document.addEventListener('DOMContentLoaded', () => {
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const successPanel = document.getElementById('wizard-success');
    
    const progressNode1 = document.getElementById('progress-1');
    const progressNode2 = document.getElementById('progress-2');
    const progressPercentage = document.querySelector('.percentbar_blue');
    const progressTitle = document.querySelector('.gf_progressbar_title');

    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const submitBtn = document.getElementById('submit-btn');
    const form = document.getElementById('wizard-form');

    // Modules data dictionary matching crawled configurations
    const examModules = {
        'Basiskennis Boekhouden (BKB)': [],
        'Basiskennis Calculatie (BKC)': [],
        'Praktijkdiploma Boekhouden (PDB)': [
            'Bedrijfsadministratie niveau 4',
            'Kostencalculatie niveau 4',
            'Financiering niveau 4'
        ],
        'Moderne Bedrijfadministratie (MBA)': [
            'Bedrijfsadministratie niveau 5',
            'Kostencalculatie niveau 5',
            'Financiering niveau 5',
            'Belastingwetgeving niveau 5'
        ],
        'Vakopleiding Bedrijfsadministratie & Accountancy (VBA)': [
            'Bedrijfsadministratie niveau 6',
            'Externe Verslaggeving niveau 6',
            'Financiering niveau 6',
            'Belastingwetgeveing niveau 6',
            'Management Accounting & Control niveau 6'
        ],
        'Basiskennis Loonadministratie (BKL)': [
            'Loonheffingen niveau 3',
            'Arbeidsrecht & Sociale Zekerheid niveau 3'
        ],
        'Medewerker Personeelszaken (MPZ)': [
            'Loonheffingen niveau 3',
            'Arbeidsrecht & Sociale Zekerheid niveau 3',
            'Personeel, Organisatie & Communicatie niveau 3'
        ],
        'Praktijkdiploma Loonadministratie (PDL)': [
            'Loonheffingen niveau 4',
            'Arbeidsrecht & Sociale Zekerheid niveau 4',
            'Personeel, Organisatie & Communicatie niveau 4'
        ],
        'Vakopleiding Payroll Services (VPS)': [
            'Loonheffingen niveau 5',
            'Personeel & Organisatie niveau 5',
            'Communicatie niveau 5'
        ],
        'Compensation & Benefits Consultant (CBC) - Loonadministratie': [
            'Strategische Arbeidsvoorwaarden & Belonen',
            'Eindwerkstuk CBC',
            'Communicatieve- & adviesvaardigheden'
        ],
        'Compensation & Benefits Consultant (CBC) - Personeel en Organisatie': [
            'Strategische Arbeidsvoorwaarden & Belonen',
            'Eindwerkstuk CBC',
            'Communicatieve- & adviesvaardigheden'
        ],
        'Nemas Middle Management': [
            'Middle Management & Bedrijfsvoering',
            'Algemene Managementkennis'
        ],
        'Nemas HRM': [
            'HRM & Organisatie'
        ],
        'Personeelsconsulent': [
            'Arbeidsrecht & Sociale Zekerheid niveau 4',
            'Zakelijke Correspondentie Nederlands',
            'Middle Management & Bedrijfsvoering'
        ],
        'Associatie Praktijkdiploma Juridisch Adviseur': [
            'Arbeidsrecht niveau 5',
            'Ondernemingsrecht niveau 5',
            'Vermogensrecht niveau 5'
        ],
        'Associatie Praktijkdiploma Paralegal': [
            'Arbeidsrecht niveau 5',
            'Ondernemingsrecht niveau 5',
            'Vermogensrecht niveau 5',
            'Juridische vaardigheden niveau 4'
        ]
    };

    // 1. Dynamic Checkbox Render based on Selected Exam
    const examSelector = document.getElementById('exam-selector');
    const modulesCheckboxContainer = document.getElementById('modules-checkbox-container');
    const modulesSection = document.getElementById('modules-section');

    const renderModules = () => {
        const selectedExam = examSelector.value;
        const modules = examModules[selectedExam] || [];
        
        // Clear previous
        modulesCheckboxContainer.innerHTML = '';
        
        if (modules.length > 0) {
            modulesSection.style.display = 'block';
            modules.forEach((module, index) => {
                const item = document.createElement('div');
                item.className = 'checkbox-item';
                item.style.marginBottom = '10px';
                
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `module-${index}`;
                checkbox.value = module;
                checkbox.className = 'subject-module-checkbox';
                
                const label = document.createElement('label');
                label.htmlFor = `module-${index}`;
                label.innerText = module;
                label.style.display = 'inline';
                label.style.marginLeft = '8px';
                label.style.fontWeight = '500';
                
                item.appendChild(checkbox);
                item.appendChild(label);
                modulesCheckboxContainer.appendChild(item);
            });
        } else {
            modulesSection.style.display = 'none';
        }
    };

    if (examSelector) {
        examSelector.addEventListener('change', renderModules);
        // Initial render
        renderModules();
    }

    // 2. Drag & Drop Upload Size Check
    const fileInput = document.getElementById('file-upload');
    const dragArea = document.getElementById('drag-drop-area');
    const fileListInfo = document.getElementById('file-list-info');

    if (dragArea && fileInput) {
        dragArea.addEventListener('click', () => fileInput.click());
        
        dragArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            dragArea.style.borderColor = 'var(--primary-hover)';
            dragArea.style.backgroundColor = 'rgba(88, 191, 181, 0.08)';
        });

        dragArea.addEventListener('dragleave', () => {
            dragArea.style.borderColor = 'var(--primary-color)';
            dragArea.style.backgroundColor = 'rgba(88, 191, 181, 0.02)';
        });

        dragArea.addEventListener('drop', (e) => {
            e.preventDefault();
            dragArea.style.borderColor = 'var(--primary-color)';
            dragArea.style.backgroundColor = 'rgba(88, 191, 181, 0.02)';
            
            if (e.dataTransfer.files.length > 0) {
                fileInput.files = e.dataTransfer.files;
                handleFileSelect();
            }
        });

        fileInput.addEventListener('change', handleFileSelect);
    }

    function handleFileSelect() {
        const files = fileInput.files;
        fileListInfo.innerHTML = '';
        
        if (files.length === 0) return;
        
        const file = files[0];
        const maxLimit = 2 * 1024 * 1024; // 2MB in bytes
        
        if (file.size > maxLimit) {
            alert(`Bestand "${file.name}" is groter dan 2 MB. Kies een kleiner bestand.`);
            fileInput.value = ''; // Clear input
            return;
        }

        const info = document.createElement('div');
        info.style.color = 'var(--primary-hover)';
        info.style.fontWeight = '600';
        info.style.marginTop = '10px';
        info.innerText = `📎 Geselecteerd: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        fileListInfo.appendChild(info);
    }

    // 3. Step Navigation and Validation
    const validateStep1 = () => {
        const requiredFields = [
            'voorletters', 'voornaam', 'achternaam', 
            'geboortedatum-dag', 'geboortedatum-maand', 'geboortedatum-jaar',
            'geboorteplaats', 'straat', 'huisnummer', 'woonplaats', 'telefoon', 'email'
        ];
        
        // Gender check
        const genderChecked = document.querySelector('input[name="geslacht"]:checked');
        if (!genderChecked) {
            alert('Selecteer uw geslacht.');
            return false;
        }

        for (const fieldId of requiredFields) {
            const input = document.getElementById(fieldId);
            if (!input || !input.value.trim()) {
                const label = input ? document.querySelector(`label[for="${fieldId}"]`) : null;
                const labelText = label ? label.innerText.replace('*', '').trim() : fieldId;
                alert(`Vul het verplichte veld "${labelText}" in.`);
                if (input) input.focus();
                return false;
            }
        }

        // Email format check
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            alert('Vul een geldig e-mailadres in.');
            emailInput.focus();
            return false;
        }

        // Checkbox opt-in diplomaregister validation (should be checked JA or NEE)
        const diplomaregisterChecked = document.querySelector('input[name="diplomaregister"]:checked');
        if (!diplomaregisterChecked) {
            alert('Selecteer uw optie voor het Diplomaregister.');
            return false;
        }

        return true;
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (validateStep1()) {
                // Transition to Step 2
                step1.style.display = 'none';
                step2.style.display = 'block';
                
                // Update progress bar UI
                progressNode2.classList.add('active');
                progressPercentage.style.width = '100%';
                progressPercentage.querySelector('span').innerText = '100%';
                progressTitle.innerHTML = 'Stap 2 van 2 - Examen Details';
                
                // Scroll to top of form
                document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            // Transition back to Step 1
            step2.style.display = 'none';
            step1.style.display = 'block';
            
            // Update progress bar UI
            progressNode2.classList.remove('active');
            progressPercentage.style.width = '50%';
            progressPercentage.querySelector('span').innerText = '50%';
            progressTitle.innerHTML = 'Stap 1 van 2 - Basisgegevens';
            
            // Scroll to top of form
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 4. Submit Event Action saving to LocalStorage
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate Step 2 inputs
            const examLocation = document.getElementById('exam-location').value;
            if (!examLocation) {
                alert('Selecteer een examenlocatie.');
                return;
            }

            // Check if modules exist and at least one is checked
            const selectedExam = examSelector.value;
            const modulesList = examModules[selectedExam] || [];
            let checkedModules = [];
            if (modulesList.length > 0) {
                const checkboxes = document.querySelectorAll('.subject-module-checkbox:checked');
                if (checkboxes.length === 0) {
                    alert('Selecteer ten minste één examenmodule.');
                    return;
                }
                checkboxes.forEach(cb => checkedModules.push(cb.value));
            }

            // File upload check
            if (!fileInput.files || fileInput.files.length === 0) {
                alert('Upload een kopie van uw ID en het betalingsbewijs.');
                return;
            }

            // Captcha check
            const captchaChecked = document.getElementById('captcha-check').checked;
            if (!captchaChecked) {
                alert('Bevestig alstublieft de veiligheidsverificatie (Ik ben geen robot).');
                return;
            }

            // Retrieve form values
            const formData = {
                personal: {
                    geslacht: document.querySelector('input[name="geslacht"]:checked').value,
                    voorletters: document.getElementById('voorletters').value.trim(),
                    voornaam: document.getElementById('voornaam').value.trim(),
                    achternaam: document.getElementById('achternaam').value.trim(),
                    geboortedatum: `${document.getElementById('geboortedatum-dag').value}-${document.getElementById('geboortedatum-maand').value}-${document.getElementById('geboortedatum-jaar').value}`,
                    geboorteplaats: document.getElementById('geboorteplaats').value.trim(),
                    adres: {
                        straat: document.getElementById('straat').value.trim(),
                        huisnummer: document.getElementById('huisnummer').value.trim(),
                        toevoeging: document.getElementById('toevoeging').value.trim(),
                        woonplaats: document.getElementById('woonplaats').value.trim(),
                        land: document.getElementById('land').value
                    },
                    telefoon: document.getElementById('telefoon').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    opleidingsinstituut: document.getElementById('opleidingsinstituut').value.trim(),
                    diplomaregister: document.querySelector('input[name="diplomaregister"]:checked').value
                },
                exam: {
                    locatie: examLocation,
                    examen: selectedExam,
                    modules: checkedModules,
                    fileName: fileInput.files[0].name
                },
                timestamp: new Date().toISOString()
            };

            // Save to LocalStorage
            let currentRegistrations = JSON.parse(localStorage.getItem('icec_registrations') || '[]');
            currentRegistrations.push(formData);
            localStorage.setItem('icec_registrations', JSON.stringify(currentRegistrations));

            // Switch to success view
            document.querySelector('.wizard-progress').style.display = 'none';
            step2.style.display = 'none';
            successPanel.style.display = 'block';
            
            // Scroll to top of container
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

function resetWizardForm() {
    location.reload();
}
