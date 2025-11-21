document.getElementById('resume-form').addEventListener('submit', function (event) {
    event.preventDefault();
    const Name = document.getElementById("name").value;
    const Email = document.getElementById("email").value;
    const Dateofbirth = document.getElementById("dob").value;
    const Gender = document.querySelector('input[name="gender"]:checked');
    const Phone = document.getElementById("phone").value;
    const Address = document.getElementById("address").value;
    const Hobbies = document.getElementById("hobbies").value;
    const Carrierobjective = document.getElementById("carrier-objective").value;
    const Qualification = document.getElementById("qualification").value;
    const Skills = document.getElementById("skills").value;
    const Workexperience = document.getElementById("work-experience").value;
   
    const resumeData={
      Name,
      Email,
      Dateofbirth,
      Gender,
      Phone,
      Address,
      Hobbies,
      Carrierobjective,
      Qualification,
      Skills,
      Workexperience,
    };

    let allResumes=JSON.parse(localStorage.getItem("records"));
    if (!Array.isArray(allResumes)) {
        allResumes = [];
    }
    
    allResumes.push(resumeData);
    localStorage.setItem("records",JSON.stringify(allResumes));
    console.log("Saved Data:",resumeData);
    console.log("All Resumes:",allResumes);

    document.getElementById("display-name").innerText = Name;
    document.getElementById("display-email").innerText = Email;
    document.getElementById("display-phone").innerText = Phone;
      document.getElementById("display-dob").textContent = Dateofbirth;
      document.getElementById("display-gender").textContent = Gender ? Gender.value : ""; 
     document.getElementById("display-address").innerText = Address;
     document.getElementById("display-hobbies").innerText =Hobbies;
     document.getElementById("display-carrier-objective").innerText =Carrierobjective;
      document.getElementById("display-qualification").innerText =Qualification;
    document.getElementById("display-skills").innerText = Skills;
    document.getElementById("display-work-experience").innerText =Workexperience;

    document.getElementById("resumeOutput").style.display = "block";
document.getElementById("resumeOutput").style.visibility = "visible";
document.getElementById("resumeOutput").style.opacity = "1";
});

// Download / Print to PDF using native browser print-to-PDF
document.getElementById("downloadBtn").addEventListener("click", () => {
    const element = document.getElementById("resumeOutput");

    if (!element || element.innerText.trim() === "") {
        alert("Please fill the form and click Submit before downloading.");
        return;
    }

    const printableWindow = window.open("", "_blank", "width=900,height=1200");
    if (!printableWindow) {
        alert("Popup blocked! Please allow popups for this site to download the PDF.");
        return;
    }

    const styles = `
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 30px;
                background: #ffffff;
                color: #000000;
            }
            h1, h2, h3, h4 {
                text-align: center;
            }
            #resumeOutput {
                width: 100%;
                margin: auto;
            }
            p {
                margin: 6px 0;
            }
            hr {
                border: none;
                border-top: 1px solid #999;
                margin: 12px 0;
            }
        </style>
    `;

    printableWindow.document.write(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>Resume PDF</title>
                ${styles}
            </head>
            <body>
                ${element.outerHTML}
            </body>
        </html>
    `);

    printableWindow.document.close();
    printableWindow.focus();
    printableWindow.print();
    printableWindow.close();
});