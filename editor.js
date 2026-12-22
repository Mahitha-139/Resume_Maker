// ========================================
// 1. PERSONAL INFORMATION
// ========================================

const personalFields = [
    ["fullName", "previewName", "Your Name"],
    ["jobTitle", "previewJobTitle", "Your Professional Title"],
    ["email", "previewEmail", "your@email.com"],
    ["phone", "previewPhone", "Phone Number"],
    ["location", "previewLocation", "Your Location"],
    ["linkedin", "previewLinkedIn", "LinkedIn"],
    ["github", "previewGitHub", "GitHub"],
    ["portfolio", "previewPortfolio", "Portfolio"]
];

personalFields.forEach(function (field) {
    const input = document.getElementById(field[0]);
    const preview = document.getElementById(field[1]);
    const placeholder = field[2];

    input.addEventListener("input", function () {
        preview.textContent = input.value.trim() || placeholder;
    });
});

document.getElementById("summary").addEventListener("input", function () {
    document.getElementById("previewSummary").textContent =
        this.value.trim() || "Your professional summary will appear here.";
});


// ========================================
// 2. SECTION CONFIGURATION
// ========================================

const sectionConfig = {
    education: {
        container: "educationFields",
        preview: "previewEducation",
        fields: [
            {
                name: "degree", label: "Degree / Course",
                placeholder: "Example: B.Tech Computer Science"
            },
            {
                name: "institution", label: "Institution",
                placeholder: "College or University name"
            },
            {
                name: "year", label: "Year",
                placeholder: "Example: 2022 - 2026"
            }
        ]
    },

    skills: {
        container: "skillsFields",
        preview: "previewSkills",
        fields: [
            {
                name: "skill", label: "Skill",
                placeholder: "Example: Python"
            }
        ]
    },

    projects: {
        container: "projectsFields",
        preview: "previewProjects",
        fields: [
            {
                name: "title", label: "Project Name",
                placeholder: "Example: SmartCV Resume Builder"
            },
            {
                name: "description", label: "Project Description",
                placeholder: "Describe what you developed...", textarea: true
            }
        ]
    },

    experience: {
        container: "experienceFields",
        preview: "previewExperience",
        fields: [
            {
                name: "role", label: "Job Role",
                placeholder: "Example: Web Development Intern"
            },
            {
                name: "company", label: "Company",
                placeholder: "Company name"
            },
            {
                name: "duration", label: "Duration",
                placeholder: "Example: June 2025 - August 2025"
            },
            {
                name: "description", label: "Description",
                placeholder: "Describe your responsibilities...", textarea: true
            }
        ]
    },

    certifications: {
        container: "certificationsFields",
        preview: "previewCertifications",
        fields: [
            {
                name: "name",
                label: "Certification Name",
                placeholder: "Example: Python Programming"
            },
            {
                name: "issuer",
                label: "Issuing Organization",
                placeholder: "Example: Coursera"
            },
            {
                name: "date",
                label: "Issue Date",
                placeholder: "Example: December 2026"
            },
            {
                name: "link",
                label: "Credential URL",
                placeholder: "https://example.com/certificate"
            }
        ]
    },

    achievements: {
        container: "achievementsFields",
        preview: "previewAchievements",
        fields: [
            {
                name: "title",
                label: "Achievement Title",
                placeholder: "Example: First Prize in Coding Competition"
            },
            {
                name: "date",
                label: "Date",
                placeholder: "Example: 2026"
            },
            {
                name: "description",
                label: "Description",
                placeholder: "Describe your achievement...",
                textarea: true
            }
        ]
    },

    languages: {
        container: "languagesFields",
        preview: "previewLanguages",
        fields: [
            {
                name: "language",
                label: "Language",
                placeholder: "Example: English"
            },
            {
                name: "proficiency",
                label: "Proficiency",
                placeholder: "Select proficiency",
                select: true,
                options: [
                    "Beginner",
                    "Intermediate",
                    "Fluent",
                    "Native"
                ]
            }
        ]
    }
};


// ========================================
// 3. CREATE A NEW ENTRY
// ========================================

function addEntry(sectionName) {

    const config = sectionConfig[sectionName];
    const container = document.getElementById(config.container);

    const card = document.createElement("div");
    card.className = "entry-card";

    config.fields.forEach(function (field) {

        const label = document.createElement("label");
        label.textContent = field.label;

        let input;

        if (field.textarea) {

            input = document.createElement("textarea");
            input.rows = 3;

        } else if (field.select) {

            input = document.createElement("select");

            const placeholderOption = document.createElement("option");
            placeholderOption.value = "";
            placeholderOption.textContent = field.placeholder;
            input.appendChild(placeholderOption);

            field.options.forEach(function (option) {
                const optionElement = document.createElement("option");
                optionElement.value = option;
                optionElement.textContent = option;
                input.appendChild(optionElement);
            });

        } else {

            input = document.createElement("input");
            input.type = "text";
        }

        input.placeholder = field.placeholder;
        input.dataset.field = field.name;

        card.appendChild(label);
        card.appendChild(input);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function () {
        card.remove();
        updateSectionPreview(sectionName);
    });

    card.appendChild(removeButton);
    container.appendChild(card);

    updateSectionPreview(sectionName);
}


// ========================================
// 4. ADD BUTTONS
// ========================================

document.querySelectorAll("[data-add]").forEach(function (button) {

    button.addEventListener("click", function () {
        const sectionName = button.dataset.add;
        addEntry(sectionName);
    });

});


// ========================================
// 5. UPDATE SECTION PREVIEW
// ========================================

function updateSectionPreview(sectionName) {

    const config = sectionConfig[sectionName];

    const container = document.getElementById(config.container);
    const preview = document.getElementById(config.preview);

    // Clear old preview content
    preview.replaceChildren();

    const cards = container.querySelectorAll(".entry-card");

    cards.forEach(function (card) {

        const values = {};

        card.querySelectorAll("[data-field]").forEach(function (input) {
            values[input.dataset.field] = input.value.trim();
        });

        const hasContent = Object.values(values).some(value => value);

        if (!hasContent) {
            return;
        }

        // Skills are displayed as a bullet list
        if (sectionName === "skills") {

            const list = document.createElement("ul");
            list.className = "preview-list";

            const item = document.createElement("li");
            item.textContent = values.skill || "";

            list.appendChild(item);
            preview.appendChild(list);

            return;
        }

        const entry = document.createElement("div");
        entry.className = "preview-entry";

        let heading = "";
        let details = "";

        if (sectionName === "education") {
            heading = values.degree;
            details = [values.institution, values.year]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "projects") {
            heading = values.title;
            details = values.description;
        }

        if (sectionName === "experience") {
            heading = values.role;
            details = [values.company, values.duration]
                .filter(Boolean).join(" | ");

            if (values.description) {
                details += (details ? "\n" : "") + values.description;
            }
        }

        if (sectionName === "certifications") {
            heading = values.name;
            details = [values.issuer, values.date, values.link]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "achievements") {
            heading = values.title;
            details = [values.date, values.description]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "languages") {
            heading = values.language;
            details = values.proficiency;
        }

        if (heading) {
            const strong = document.createElement("strong");
            strong.textContent = heading;
            entry.appendChild(strong);
        }

        if (details) {
            const paragraph = document.createElement("p");
            paragraph.textContent = details;
            entry.appendChild(paragraph);
        }

        preview.appendChild(entry);
    });
}


// ========================================
// 6. UPDATE WHEN USER TYPES
// ========================================

Object.keys(sectionConfig).forEach(function (sectionName) {

    const container = document.getElementById(
        sectionConfig[sectionName].container
    );

    container.addEventListener("input", function () {
        updateSectionPreview(sectionName);
    });

});


// ========================================
// 7. CREATE ONE EMPTY ENTRY PER SECTION
// ========================================

Object.keys(sectionConfig).forEach(function (sectionName) {
    addEntry(sectionName);
});
// ========================================
// STAGE 4: SECTION CUSTOMIZATION
// ========================================


// 1. Define default customization settings

const defaultStyles = {
    fontFamily: "Arial",
    headingSize: "18",
    bodySize: "14",
    bold: false,
    italic: false,
    alignment: "left",
    separator: "solid"
};


// 2. Store settings separately for each section

const sectionStyles = {};


// 3. Available sections

const customizableSections = [
    {
        id: "summary",
        name: "Professional Summary"
    },
    {
        id: "education",
        name: "Education"
    },
    {
        id: "skills",
        name: "Skills"
    },
    {
        id: "projects",
        name: "Projects"
    },
    {
        id: "experience",
        name: "Work Experience"
    },
    {
        id: "certifications",
        name: "Certifications"
    },
    {
        id: "achievements",
        name: "Achievements & Awards"
    },
    {
        id: "languages",
        name: "Languages"
    }
];


// 4. Create a customization control

function createSelectControl(labelText, options, value, callback) {

    const wrapper = document.createElement("div");
    wrapper.className = "custom-control";

    const label = document.createElement("label");
    label.textContent = labelText;

    const select = document.createElement("select");

    options.forEach(function (option) {

        const optionElement = document.createElement("option");

        optionElement.value = option.value;
        optionElement.textContent = option.label;

        if (option.value === value) {
            optionElement.selected = true;
        }

        select.appendChild(optionElement);

    });

    select.addEventListener("change", function () {
        callback(select.value);
    });

    wrapper.appendChild(label);
    wrapper.appendChild(select);

    return wrapper;
}


// 5. Create customization checkboxes

function createCheckbox(labelText, checked, callback) {

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checked;

    checkbox.addEventListener("change", function () {
        callback(checkbox.checked);
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(labelText));

    return label;
}


// 6. Apply customization to the selected preview section

function applySectionStyle(sectionId) {

    const settings = sectionStyles[sectionId];

    const section = document.querySelector(
        '.resume-section[data-section="' + sectionId + '"]'
    );

    if (!section) {
        return;
    }

    const heading = section.querySelector("h2");

    // Font family
    section.style.fontFamily = settings.fontFamily;

    // Text alignment
    section.style.textAlign = settings.alignment;
    section.style.setProperty("--body-size", settings.bodySize + "px");

    section.style.setProperty(
        "--body-weight",
        settings.bold ? "bold" : "normal"
    );

    section.style.setProperty(
        "--body-style",
        settings.italic ? "italic" : "normal"
    );

    // Heading size
    if (heading) {
        heading.style.fontSize = settings.headingSize + "px";
        heading.style.borderBottom =
            settings.separator === "none"
                ? "none"
                : "1px " + settings.separator + " #777";
    }

    // Apply body text styles
    const bodyElements = section.querySelectorAll(
        "p, li, .preview-entry, .preview-list"
    );

    bodyElements.forEach(function (element) {

        element.style.fontSize = settings.bodySize + "px";

        element.style.fontWeight =
            settings.bold ? "bold" : "normal";

        element.style.fontStyle =
            settings.italic ? "italic" : "normal";

    });

}


// 7. Build the customization panel for each section

function buildCustomizationPanel(sectionInfo) {

    const sectionId = sectionInfo.id;

    const panel = document.querySelector(
        '[data-customize="' + sectionId + '"]'
    );

    if (!panel) {
        return;
    }

    // Create independent settings for this section
    sectionStyles[sectionId] = { ...defaultStyles };

    const heading = document.createElement("h3");
    heading.textContent = "Customize " + sectionInfo.name;

    panel.appendChild(heading);


    // FONT FAMILY

    panel.appendChild(
        createSelectControl(
            "Font Family",
            [
                { value: "Arial", label: "Arial" },
                { value: "Georgia", label: "Georgia" },
                { value: "Times New Roman", label: "Times New Roman" },
                { value: "Verdana", label: "Verdana" },
                { value: "Trebuchet MS", label: "Trebuchet MS" }
            ],
            sectionStyles[sectionId].fontFamily,
            function (value) {
                sectionStyles[sectionId].fontFamily = value;
                applySectionStyle(sectionId);
            }
        )
    );


    // HEADING SIZE

    panel.appendChild(
        createSelectControl(
            "Heading Font Size",
            [16, 18, 20, 22, 24].map(size => ({
                value: String(size),
                label: size + " px"
            })),
            sectionStyles[sectionId].headingSize,
            function (value) {
                sectionStyles[sectionId].headingSize = value;
                applySectionStyle(sectionId);
            }
        )
    );


    // BODY SIZE

    panel.appendChild(
        createSelectControl(
            "Body Font Size",
            [12, 13, 14, 15, 16, 18].map(size => ({
                value: String(size),
                label: size + " px"
            })),
            sectionStyles[sectionId].bodySize,
            function (value) {
                sectionStyles[sectionId].bodySize = value;
                applySectionStyle(sectionId);
            }
        )
    );


    // TEXT ALIGNMENT

    panel.appendChild(
        createSelectControl(
            "Text Alignment",
            [
                { value: "left", label: "Left" },
                { value: "center", label: "Center" },
                { value: "right", label: "Right" },
                { value: "justify", label: "Justify" }
            ],
            sectionStyles[sectionId].alignment,
            function (value) {
                sectionStyles[sectionId].alignment = value;
                applySectionStyle(sectionId);
            }
        )
    );


    // SEPARATOR STYLE

    panel.appendChild(
        createSelectControl(
            "Heading Separator",
            [
                { value: "none", label: "No Separator" },
                { value: "solid", label: "Solid Line" },
                { value: "dashed", label: "Dashed Line" },
                { value: "dotted", label: "Dotted Line" },
                { value: "double", label: "Double Line" }
            ],
            sectionStyles[sectionId].separator,
            function (value) {
                sectionStyles[sectionId].separator = value;
                applySectionStyle(sectionId);
            }
        )
    );


    // BOLD AND ITALIC

    const checkboxContainer = document.createElement("div");
    checkboxContainer.className = "custom-checkboxes";

    checkboxContainer.appendChild(
        createCheckbox(
            "Bold",
            false,
            function (value) {
                sectionStyles[sectionId].bold = value;
                applySectionStyle(sectionId);
            }
        )
    );

    checkboxContainer.appendChild(
        createCheckbox(
            "Italic",
            false,
            function (value) {
                sectionStyles[sectionId].italic = value;
                applySectionStyle(sectionId);
            }
        )
    );

    panel.appendChild(checkboxContainer);

}


// 8. Initialize all customization panels

customizableSections.forEach(function (sectionInfo) {
    buildCustomizationPanel(sectionInfo);
});
// ========================================
// STAGE 5: PDF DOWNLOAD
// ========================================


// 1. Collect personal information

function collectPersonalInformation() {

    return {
        name: document.getElementById("fullName").value,
        job_title: document.getElementById("jobTitle").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        location: document.getElementById("location").value,
        linkedin: document.getElementById("linkedin").value,
        github: document.getElementById("github").value,
        portfolio: document.getElementById("portfolio").value
    };

}


// 2. Collect dynamic section entries

function collectSectionEntries(sectionName) {

    const container = document.getElementById(
        sectionConfig[sectionName].container
    );

    const cards = container.querySelectorAll(".entry-card");

    const entries = [];

    cards.forEach(function (card) {

        const item = {};

        card.querySelectorAll("[data-field]").forEach(function (input) {

            item[input.dataset.field] = input.value.trim();

        });

        entries.push(item);

    });

    return entries;

}


// 3. Collect customization settings

function collectCustomizationSettings() {

    const styles = {};

    customizableSections.forEach(function (section) {

        styles[section.id] = {
            ...sectionStyles[section.id]
        };

    });

    return styles;

}


// 4. Prepare complete resume data

function collectResumeData() {

    return {
        personal: collectPersonalInformation(),

        summary: document.getElementById("summary").value,

        education: collectSectionEntries("education"),
        skills: collectSectionEntries("skills"),
        projects: collectSectionEntries("projects"),
        experience: collectSectionEntries("experience"),

        certifications: collectSectionEntries("certifications"),
        achievements: collectSectionEntries("achievements"),
        languages: collectSectionEntries("languages"),

        styles: collectCustomizationSettings(),

        section_order: Array.from(
            document.querySelectorAll(
                "#resumeContent > .resume-section"
            )
        )
            .filter(section => section.dataset.visible !== "false")
            .map(section => section.dataset.section)
    };
}

// 5. Download PDF when button is clicked

document.getElementById("downloadPDF").addEventListener(
    "click",
    async function () {

        const button = this;

        const message = document.getElementById("downloadMessage");

        button.disabled = true;
        button.textContent = "Generating PDF...";

        message.textContent = "Please wait while your resume is generated.";
        message.style.color = "#3157d5";

        try {

            const resumeData = collectResumeData();

            const response = await fetch("/generate-pdf", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(resumeData)

            });


            if (!response.ok) {

                let errorMessage = "Unable to generate PDF.";

                try {
                    const result = await response.json();
                    errorMessage = result.error || errorMessage;
                } catch (error) {
                    // Keep the default error message.
                }

                throw new Error(errorMessage);

            }


            // Convert server response into a downloadable PDF

            const pdfBlob = await response.blob();

            const downloadUrl = URL.createObjectURL(pdfBlob);

            const downloadLink = document.createElement("a");

            downloadLink.href = downloadUrl;
            downloadLink.download = "SmartCV_Resume.pdf";

            document.body.appendChild(downloadLink);

            downloadLink.click();

            downloadLink.remove();

            URL.revokeObjectURL(downloadUrl);


            message.textContent = "Your resume PDF was generated successfully!";
            message.style.color = "#16834a";

        }

        catch (error) {

            console.error("PDF Error:", error);

            message.textContent = error.message;
            message.style.color = "#e74c3c";

        }

        finally {

            button.disabled = false;
            button.textContent = "Download Resume as PDF";

        }

    }
);

// ========================================
// STAGE 6: SECTION REORDERING
// ========================================

const reorderableSections = [
    { id: "summary", name: "Professional Summary" },
    { id: "education", name: "Education" },
    { id: "skills", name: "Skills" },
    { id: "projects", name: "Projects" },
    { id: "experience", name: "Work Experience" },
    { id: "certifications", name: "Certifications" },
    { id: "achievements", name: "Achievements & Awards" },
    { id: "languages", name: "Languages" }
];

const reorderContainer = document.getElementById("reorderControls");

function updateReorderControls() {
    reorderContainer.replaceChildren();

    const sections = Array.from(
        document.querySelectorAll("#resumeContent > .resume-section")
    );

    sections.forEach(function (section, index) {
        const row = document.createElement("div");
        row.className = "reorder-row";

        const title = document.createElement("strong");
        const sectionInfo = reorderableSections.find(
            item => item.id === section.dataset.section
        );

        title.textContent = sectionInfo
            ? sectionInfo.name
            : section.dataset.section;

        const visibilityLabel = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = section.dataset.visible !== "false";

        visibilityLabel.appendChild(checkbox);
        visibilityLabel.append(" Show");

        checkbox.addEventListener("change", function () {
            section.dataset.visible = checkbox.checked ? "true" : "false";
            section.classList.toggle("section-hidden", !checkbox.checked);
        });

        const buttons = document.createElement("div");
        buttons.className = "reorder-buttons";

        const upButton = document.createElement("button");
        upButton.type = "button";
        upButton.textContent = "↑";
        upButton.disabled = index === 0;

        upButton.addEventListener("click", function () {
            const previous = section.previousElementSibling;
            if (previous) {
                section.parentElement.insertBefore(section, previous);
                updateReorderControls();
            }
        });

        const downButton = document.createElement("button");
        downButton.type = "button";
        downButton.textContent = "↓";
        downButton.disabled = index === sections.length - 1;

        downButton.addEventListener("click", function () {
            const next = section.nextElementSibling;
            if (next) {
                section.parentElement.insertBefore(next, section);
                updateReorderControls();
            }
        });

        buttons.append(upButton, downButton);
        row.append(title, visibilityLabel, buttons);
        reorderContainer.appendChild(row);
    });
}
updateReorderControls();