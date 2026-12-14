const volunteerRoles = [
	{
		name:"Animal Care Volunteer",
		description:"Help care for animals by feeding, grooming, and providing companionship.",
		schedule:"Flexible hours, typically 2-6 hours per week."
		
	},
	
	{
		name:"Fostering",
		description:"Provide temporary homes for animals in need until they find their furever homes.",
		schedule:"Flexible, typically 2-6 weeks per foster placement."
	},
	
	{
		name:"Adoption Events",
		description:"Assist with organizing and running adoption events, including setting up, greeting visitors, and helping with adoptions.",
		schedule:"Flexible, weekends on Saturdays and Sundays, typically 4-6 hours per event."
	},
	
	{
		name:"Community Outreach",
		description:"Assist with community outreach efforts, such as educational programs, school visits, and public awareness campaigns.",
		schedule:"Flexible hours, typically 2-4 hours per week."
	}
];

//empty array to store the selected role
let selectedRole = [];

//function to load the saved role from local storage
function loadSavedRole(){
	const savedRole = localStorage.getItem("twinCitiesAnimalRescueSelectedRole");
	if(savedRole){
		selectedRole = JSON.parse(savedRole);
		}
}//end of loadSavedRole function

//function to save the selected role to local storage
function saveRole(){
	localStorage.setItem("twinCitiesAnimalRescueSelectedRole", JSON.stringify(selectedRole));
}//end of saveRole function

//function to display the role details
function showRoleDetails(roleName){
	const detailsBox = document.getElementById("role-details");
	if(!detailsBox){
		return;	
	}
	
	//initialize chosenRole to null
	let chosenRole = null;
	for(let i = 0; i<volunteerRoles.length; i++){
		if(volunteerRoles[i].name === roleName){
			chosenRole = volunteerRoles[i];
		}
	}
	
	if(chosenRole){
		detailsBox.innerHTML = "<p><strong>" + 
		chosenRole.name + "</strong></p>" +
		"<p>" + chosenRole.description + "</p>" +
		"<p><strong>Schedule:</strong> " + chosenRole.schedule + "</p>";
		
		}
	}//end of showRoleDetails function
	
//function to update the tracker with the selected role	
function updateTracker(){
	const buttons = document.querySelectorAll(".role-button");
	const summaryTracker = document.getElementById("saved-role-summary");
	if(!summaryTracker){
		return;
		}
	for(let i = 0; i < buttons.length; i++){
		const roleName = buttons[i].textContent.trim();
		if(selectedRole.includes(roleName)){
			buttons[i].classList.add("selected");
			}else{ 
				buttons[i].classList.remove("selected");
			}		
		}
	if(selectedRole.length > 0){
		summaryTracker.textContent = selectedRole.join(", ");
		}else{
			summaryTracker.textContent = "No role selected.";
			}
}//end of updateTracker function

//add or remove role when a user clicks its button
function toggleRole(roleName){
	const index = selectedRole.indexOf(roleName);
	
	if(index === -1){
		selectedRole.push(roleName);
	}else{
		selectedRole.splice(index, 1);
	}
	saveRole();
	showRoleDetails(roleName);
	updateTracker();
}//end of toggleRole function

//function to set up click events for the volunteers interest tracker
function eventVolunteerTracker(){
	const buttons = document.querySelectorAll(".role-button");
	const clearButton = document.getElementById("clear-selection-button");
	
	if(buttons.length === 0) return;
	
	loadSavedRole();
	updateTracker();
	
	if(selectedRole.length > 0){
		showRoleDetails(selectedRole[selectedRole.length - 1]);
		}
	
	for(let i = 0; i < buttons.length; i++){	
		buttons[i].addEventListener("click", function(){
			const roleName = buttons[i].textContent.trim();
			toggleRole(roleName);
		});
	}
	
	if(clearButton){
		clearButton.addEventListener("click", function(){
			selectedRole = [];
			saveRole();
			updateTracker();
			document.getElementById("role-details").innerHTML = 
			"<p>Click on a role to see its details and add it to your saved volunteer list.</p>";
	});
	}
}//end of eventVolunteerTracker function

eventVolunteerTracker();

//**************************************************************************************//
//Contact Form Validation and localStorage												//
//**************************************************************************************//

//function to display the saved roles on the contact page
function displayContactSavedRoles(){
	const rolesDisplay = document.getElementById("contact-saved-roles");
	if(!rolesDisplay){
		return;
		}
	const savedRoles = localStorage.getItem("twinCitiesAnimalRescueSelectedRole");
	if(savedRoles){
		const parsedRoles = JSON.parse(savedRoles);
		if(parsedRoles.length > 0){
			rolesDisplay.textContent = parsedRoles.join(", ");
			return;
		}
	}
	
	rolesDisplay.textContent = "No roles selected.";
}//end of displayContactSavedRoles function
//fuction to load the saved roles from localStorage 
function loadSavedFormData(){
	const savedData = localStorage.getItem("twinCitiesAnimalRescueFormData");
	if(!savedData){
		return;
		}
	const formData = JSON.parse(savedData);
	document.getElementById("name").value = formData.name || "";
	document.getElementById("email").value = formData.email || "";
	document.getElementById("interest").value = formData.interest || "";
	document.getElementById("availability").value = formData.availability || "";
	document.getElementById("experience").value = formData.experience || "";
}//end of loadSavedFormData function
//function to clear field errors
function clearFieldErrors(){
	const errorIds=["name-error","email-error","interest-error","availability-error","experience-error"];
	const fieldIds=["name","email","interest","availability","experience"];
	
	for(let i =0; i < errorIds.length; i++){
		const errorElement = document.getElementById(errorIds[i]);
		if(errorElement){
			errorElement.textContent = "";
		}
	}
	for(let i = 0; i <fieldIds.length; i++){
		const fieldElement = document.getElementById(fieldIds[i]);
		if(fieldElement){
			fieldElement.classList.remove("input-error");
		}
	}
}//end of clearFieldErrors function

//function to set field errors
function setFieldErrors(fieldId, errorId, message){
	const errorElement = document.getElementById(errorId);
	const fieldElement = document.getElementById(fieldId);
	
	if(fieldElement){
			fieldElement.classList.add("input-error");
		}
	if(errorElement){
		errorElement.textContent = message;
	}
}//end of setFieldErrors funnction
//function to validate the contact form inputs, save the data to localStorage, and display feedback
function validateContactForm(){
	const contactForm = document.getElementById("contact-form");
	const statusBox = document.getElementById("form-status");
	const clearFormButton = document.getElementById("clear-form-button");
	
	displayContactSavedRoles();
	
	if(!contactForm){
		return;
	}
	
	loadSavedFormData();
	
	contactForm.addEventListener("submit", function(event){
		event.preventDefault();
		clearFieldErrors();
	
		if(statusBox){
					statusBox.className = "form-status";
					statusBox.innerHTML = "";
				}
		
		const nameValue = document.getElementById("name").value.trim();
		const emailValue = document.getElementById("email").value.trim();
		const interestValue = document.getElementById("interest").value.trim();
		const availabilityValue = document.getElementById("availability").value.trim();
		const experienceValue = document.getElementById("experience").value.trim();
		
		let isValid = true;
		
		if(nameValue.length < 2){
			setFieldErrors("name", "name-error", "Please enter your full name (at least 2 characters)");
			isValid = false;
		}
		if(!emailValue.includes("@")||!emailValue.includes(".")){
			setFieldErrors("email", "email-error", "Please enter a valid email address");
			isValid = false;
		}
		if(interestValue === ""){
			setFieldErrors("interest", "interest-error", "Please select your volunteering interest");
			isValid = false;
		}
		if(availabilityValue === ""){
			setFieldErrors("availability", "availability-error", "Please select your availability");
			isValid = false;
		}
		if(experienceValue.length < 10){
			setFieldErrors("experience", "experience-error", "Please provide a brief description of your experience (at least 10 characters)");
			isValid = false;
		}
		if(!isValid){
			return;
		}
		const submissionData = {
			name: nameValue,
			email: emailValue,
			interest: interestValue,
			availability: availabilityValue,
			experience: experienceValue
		};
		
		localStorage.setItem("twinCitiesAnimalRescueFormData", JSON.stringify(submissionData));
		
		contactForm.reset();
		
		if(statusBox){
						statusBox.className = "form-status success";
						statusBox.innerHTML = "<p><strong>Thank you for your submission!</strong> Your information has been saved.</p>";
		}
		
	});
	
	if(clearFormButton){
		clearFormButton.addEventListener("click", function(){
		localStorage.removeItem("twinCitiesAnimalRescueFormData");
		contactForm.reset();
		clearFieldErrors();
		if(statusBox){
			statusBox.className = "form-status";
			statusBox.innerHTML = "";
			}
		});	
	}
}//end of validateContactForm function

validateContactForm();