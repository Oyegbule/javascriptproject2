// Regex patterns
const strRegex = /^[A-Za-z]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9]{10,15}$/;
const digitRegex = /^\d+$/;

const mainForm = document.getElementById('cv-form');
const validType = {
  TEXT: 'text',
  TEXT_EMP: 'text_emp',
  EMAIL: 'email',
  DIGIT: 'digit',
  PHONENO: 'phoneno',
  ANY: 'any',
};

// user inputs element (using name attributes or IDs from form)
let firstnameElem   = mainForm.firstname,
    middlenameElem  = mainForm.middlename,
    lastnameElem    = mainForm.lastname,
    imageElem       = mainForm.image,
    designationElem = mainForm.designation,
    addressElem     = mainForm.address,
    emailElem       = mainForm.email,
    phonenoElem     = mainForm.phoneno,
    summaryElem     = mainForm.summary;

//display elements    
let nameDsp = document.getElementById('fullname_dsp'),
    imageDsp = document.getElementById('image_dsp'),
    phonenoDsp = document.getElementById('phoneno_dsp'),
    emailDsp = document.getElementById('email_dsp'),
    addressDsp = document.getElementById('address_dsp'),
    designationDsp = document.getElementById('designation_dsp'),
    summaryDsp = document.getElementById('summary_dsp'),
    projectsDsp = document.getElementById('projects_dsp'),
    achievementsDsp = document.getElementById('achievements_dsp'),
    skillsDsp = document.getElementById('skills_dsp'),
    educationsDsp = document.getElementById('educations_dsp'),
    experiencesDsp = document.getElementById('experiences_dsp');

//first line is for attributes and second one passes nodelist
const fetchValues = (attrs, ...nodeLists) => {
  let olemsAttrsCount = nodeLists.length;
  let olemsDataCount = nodeLists[0].length;
  let tempDataArr = [];

  //first loop deals with number of repeater values
  for (let i = 0; i < olemsDataCount; i++) {
    let dataObj = {}; //creating an empty object to fill the data
    //second loop fetches the data for each repeater’s values or attributes
    for (let j = 0; j < olemsAttrsCount; j++) {
      //setting the key name for the object and fill it with data 
      dataObj[attrs[j]] = nodeLists[j][i].value;
    }
    tempDataArr.push(dataObj);
  }
  return tempDataArr;
};

const getUserInputs = () => {
  //achievements
  let achievementsTitleElem = document.querySelectorAll('.achieve_title'),
      achievementsDescriptionElem = document.querySelectorAll('.achieve_description');
  //experiences
  let expTitleElem = document.querySelectorAll('.exp_title'),
      expOrganizationElem = document.querySelectorAll('.exp_organization'),
      expLocationElem = document.querySelectorAll('.exp_location'),
      expStartDateElem = document.querySelectorAll('.exp_start_date'),
      expEndDateElem = document.querySelectorAll('.exp_end_date'),
      expDescriptionElem = document.querySelectorAll('.exp_description');

  //education
  let eduSchoolElem = document.querySelectorAll('.edu_school'),
      eduDegreeElem = document.querySelectorAll('.edu_degree'),
      eduCityElem = document.querySelectorAll('.edu_city'),
      eduStartDateElem = document.querySelectorAll('.edu_start_date'),
      eduGraduationDateElem = document.querySelectorAll('.edu_graduation_date'),
      eduDescriptionElem = document.querySelectorAll('.edu_description');

  let projTitleElem = document.querySelectorAll('.proj_title'),
      projLinkElem = document.querySelectorAll('.proj_link'),
      projDescriptionElem = document.querySelectorAll('.proj_description');

  let skillElem = document.querySelectorAll('.skill');

  //event listeners for form validation 
  firstnameElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.TEXT, 'First Name'));
  middlenameElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.TEXT_EMP, 'Middle Name'));
  lastnameElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.TEXT, 'Last Name'));
  phonenoElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.PHONENO, 'Phone Number'));
  emailElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.EMAIL, 'Email'));
  addressElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Address'));
  designationElem.addEventListener('keyup', (e) => validateFormData(e.target, validType.TEXT, 'Designation'));

  achievementsTitleElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Title')));
  achievementsDescriptionElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Description')));
  expTitleElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Title')));
  expOrganizationElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Organization')));
  expLocationElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Location')));
  expStartDateElem.forEach(item => item.addEventListener('blur', (e) => validateFormData(e.target, validType.ANY, 'Start Date')));
  expEndDateElem.forEach(item => item.addEventListener('blur', (e) => validateFormData(e.target, validType.ANY, 'End Date')));
  expDescriptionElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Description')));
  eduSchoolElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'School')));
  eduDegreeElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Degree')));
  eduCityElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'City')));
  eduStartDateElem.forEach(item => item.addEventListener('blur', (e) => validateFormData(e.target, validType.ANY, 'Start Date')));
  eduGraduationDateElem.forEach(item => item.addEventListener('blur', (e) => validateFormData(e.target, validType.ANY, 'Graduation Date')));
  eduDescriptionElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Description')));
  projTitleElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Title')));
  projLinkElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Link')));
  projDescriptionElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Description')));
  skillElem.forEach(item => item.addEventListener('keyup', (e) => validateFormData(e.target, validType.ANY, 'Skill')));

  return {
    firstname: firstnameElem.value,
    middlename: middlenameElem.value,
    lastname: lastnameElem.value,
    image: imageElem.value,
    designation: designationElem.value,
    address: addressElem.value,
    email: emailElem.value,
    phoneno: phonenoElem.value,
    summary: summaryElem.value,
    achievements: fetchValues(['achieve_title', 'achieve_description'],
      achievementsTitleElem, achievementsDescriptionElem),
    experiences: fetchValues(['exp_title', 'exp_organization', 'exp_location', 'exp_start_date', 'exp_end_date', 'exp_description'],
      expTitleElem, expOrganizationElem, expLocationElem, expStartDateElem, expEndDateElem, expDescriptionElem),
    educations: fetchValues(['edu_school', 'edu_degree', 'edu_city', 'edu_start_date', 'edu_graduation_date', 'edu_description'],
      eduSchoolElem, eduDegreeElem, eduCityElem, eduStartDateElem, eduGraduationDateElem, eduDescriptionElem),  
    projects: fetchValues(['proj_title', 'proj_link', 'proj_description'],
      projTitleElem, projLinkElem, projDescriptionElem),
    skills: fetchValues(['skill'], skillElem),
  };
};

function validateFormData(olem, olemType, olemName) {
  //checking for text string and non empty string
  if (olemType == validType.TEXT) {
    if (!strRegex.test(olem.value) || olem.value.trim().length === 0) addErrMsg(olem, olemName);
    else removeErrMsg(olem);
  }

  //checking for only text string
  if (olemType == validType.TEXT_EMP) {
    if (olem.value.trim().length > 0 && !strRegex.test(olem.value)) addErrMsg(olem, olemName);
    else removeErrMsg(olem);
  }

  //checking for email
  if (olemType == validType.EMAIL) {
    if (!emailRegex.test(olem.value) || olem.value.trim().length === 0) addErrMsg(olem, olemName);
    else removeErrMsg(olem);
  }

  //checking for phone number 
  if (olemType == validType.PHONENO) {
    if (!phoneRegex.test(olem.value) || olem.value.trim().length === 0) addErrMsg(olem, olemName);
    else removeErrMsg(olem);
  }

  // checking for empty
  if (olemType == validType.ANY) {
    if (olem.value.trim().length === 0) addErrMsg(olem, olemName);
    else removeErrMsg(olem);
  }
}

function addErrMsg(formElem, formElemName) {
  if (formElem.nextElementSibling) {
    formElem.nextElementSibling.innerHTML = `${formElemName} is invalid`;
  }
}

function removeErrMsg(formElem) {
  if (formElem.nextElementSibling) {
    formElem.nextElementSibling.innerHTML = "";
  }
}

//show the list data
const showListData = (listData, listContainer) => {
  listContainer.innerHTML = "";
  listData.forEach(listItem => {
    let itemElem = document.createElement('div');
    itemElem.classList.add('preview-item');

    // Preserve insertion order
    Object.keys(listItem).forEach(key => {
      let subItemElem = document.createElement('span');
      subItemElem.classList.add('preview-item-val');
      subItemElem.innerHTML = `${listItem[key]}`;
      itemElem.appendChild(subItemElem);
    });

    listContainer.appendChild(itemElem);
  });
};


const displayCV = (userData) => {
  nameDsp.innerHTML = `${userData.firstname} ${userData.middlename} ${userData.lastname}`;
  phonenoDsp.innerHTML = userData.phoneno;
  emailDsp.innerHTML = userData.email;
  addressDsp.innerHTML = userData.address;
  designationDsp.innerHTML = userData.designation;
  summaryDsp.innerHTML = userData.summary;
  showListData(userData.projects, projectsDsp);
  showListData(userData.achievements, achievementsDsp);
  showListData(userData.skills, skillsDsp);
  showListData(userData.experiences, experiencesDsp);
  showListData(userData.educations, educationsDsp);
};

//generate cv 
const generateCV = () => {
  let userData = getUserInputs();
  displayCV(userData);
  console.log(userData);
};

function previewImage() {
  let ofReader = new FileReader();
  ofReader.readAsDataURL(imageElem.files[0]);
  ofReader.onload = function(ofEvent) {
    imageDsp.src = ofEvent.target.result;
  };
}

//print CV
function printCV() {
  window.print();
}
