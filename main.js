var closeButtons = document.querySelectorAll(".closeBtn");
var lightContainer = document.querySelector(".light-container")
var addBtn=document.querySelector("#addBtn")
var fullName=document.getElementById('fullName')
var phoneNumber=document.getElementById('phoneNumber')
var address=document.getElementById('address')
var eMail=document.getElementById('eMail')
var group=document.getElementById('group')
var notes=document.getElementById("notes")
var changeProfile=document.getElementById('changeProfile')
var contactList=[]
var currentIndex
var isFavorite = document.getElementById('isFavorite');
var isEmergency = document.getElementById('isEmergency');

closeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        closeContact();
    });
});
function closeContact(){
    lightContainer.classList.add("d-none")
}
addBtn.addEventListener("click",function(){
    openContact()
})
function openContact(){
    lightContainer.classList.remove("d-none")
}
if(JSON.parse(localStorage.getItem("contactList"))){
    contactList=JSON.parse(localStorage.getItem("contactList"))
    displayContacts()}
    else{
        contactList=[]
    }
function displayContacts(){
    var searchInput = document.getElementById('searchInput').value
    var cartona = ``;
    var favCount = 0;
    var emergencyCount = 0;
    var favoritesCartona = ``; 
    var emergencyCartona = ``; 
    
    for(var i=0;i<contactList.length;i++){
        var contact = contactList[i];
        var emergencySpan = contactList[i].isEmergency ? 
        `<span class="emergency"><i class="fa-solid fa-heart-pulse"></i>Emergency</span>` :  '';
        var favIconClass = contactList[i].isFavorite ? 'fa-star-full' : 'fa-star-regular';
        var favClass = contactList[i].isFavorite ? 'text-warning' : 'text-secondary';
        var emergencyClass = contactList[i].isEmergency ? 'text-danger' : 'text-secondary';
        
        if (contactList[i].isFavorite) {
            favCount++;
        }
        if (contactList[i].isEmergency) {
            emergencyCount++;
        }
        
        var sideCard = `
            <div class="contact d-flex justify-content-between align-items-center w-100 p-2 rounded-4  my-2">
                <div class="d-flex align-items-center">
                    <span class="letter mx-2">
                        ${contact.fullName.charAt(0)}
                    </span>
                    <div>
                        <p class="mb-0 fw-medium">${contact.fullName}</p>
                        <span class="text-secondary" style="font-size: 0.9rem;">
                            ${contact.phoneNumber}
                        </span>
                    </div>
                </div>
                <div class="call">
                    <i class="fa-solid fa-phone ${contact.isEmergency ? 'call-red' : 'calll'}"></i>
                </div>
            </div>`;
        
        if (contact.isFavorite) {
            favoritesCartona += sideCard;
        }

        if (contact.isEmergency) {
            emergencyCartona += sideCard;
        }

        if(contactList[i].fullName.toLowerCase().includes(searchInput.toLowerCase())){
            
            cartona+=` 
                        <div class="col">
                            <div class="card p-3 rounded-4">
                                <div class="d-flex align-items-center">
                                    <span class="blue-s fw-bold fs-5 mx-2" id="changeProfile">${contactList[i].fullName.charAt(0)}</span>
                                    <div>
                                        <p class="my-0 mx-2 fw-medium fs-5">${contactList[i].fullName}</p>
                                        <div class="d-flex"> <span><i class="fa-solid fa-phone mx-2"></i></span>
                                            <span> ${contactList[i].phoneNumber}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="d-flex align-items-center my-2 mx-2">
                                    <i class="fa-solid fa-envelope mx-2"
                                        style="color: #9848f9;"></i><span>${contactList[i].eMail}</span>
                                </div>
                                <div class="d-flex my-1">
                                    <span class="group mx-2">${contactList[i].group}</span>
                                   <span>${emergencySpan}</span>
                                </div>
                                <div class="card-footer">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div class="d-flex">
                                            <i class="fa-solid fa-phone mx-2 green"></i>
                                            <i class="fa-solid fa-envelope"></i>
                                        </div>
                                            <div class="iconz">
                                   <i class="fa-solid fa-star ${favClass}" onclick="toggleFavorite(${i})"></i>
                                   <i class="fa-solid fa-heart ${emergencyClass}" onclick="toggleEmergency(${i})"></i>
                                   <i class="fa-solid fa-edit" onclick="setUpdateData(${i})"></i>
                                   <i class="fa-solid fa-trash" onclick="deleteContact(${i})"></i>
                                   
        
                                            </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                
            `
        }}
        document.getElementById("contactData").innerHTML=cartona;
    lightContainer.classList.add("d-none")
    document.getElementById("totalContacts").innerHTML = contactList.length; 
    document.getElementById("totalFavorites").innerHTML = favCount; 
    document.getElementById("totalEmergency").innerHTML = emergencyCount;
    
    document.getElementById("favoritesList").innerHTML = favoritesCartona;
    document.getElementById("emergencyList").innerHTML = emergencyCartona;
}

function clearInput(){
    fullName.value="";
    phoneNumber.value="";
    eMail.value="";
    address.value="";
    group.value="select";
    notes.value="";
    changeProfile.value="";
    isFavorite.checked = false;
    isEmergency.checked = false;
}
function deleteContact(index){
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index, 1);
            localStorage.setItem("contactList", JSON.stringify(contactList));
            displayContacts();
            Swal.fire({
                title: "Deleted!",
                text: "Your contact has been deleted.",
                icon: "success"
            });
        }
    });
}
function setContactData(term){
    if ((validateName()==true)&&(validateNumber()==true)&&(validateEmail()==true)){
    var contact={
    fullName:fullName.value,
    phoneNumber:phoneNumber.value,
    eMail:eMail.value,
    address:address.value,
    group:group.value,
    notes:notes.value,
    changeProfile:changeProfile.value,
    isFavorite: isFavorite.checked, 
    isEmergency: isEmergency.checked
    }
    if(term=="save"){
        contactList.push(contact)
    }
    else{
        contactList.splice(currentIndex,1,contact)
    }
    localStorage.setItem("contactList",JSON.stringify(contactList))
    displayContacts()
    clearInput()
    if(term == "save"){
            Swal.fire({
                icon: 'success',
                title: 'Contact Saved!',
                text: `${contact.fullName} has been added.`,
                timer: 2000,
                showConfirmButton: false
            });
        }
    if(term=="update"){
        document.getElementById("saveBtn").classList.remove("d-none")
        document.getElementById("updateBtn").classList.add("d-none")
        Swal.fire({
                icon: 'success',
                title: 'Contact Updated!',
                text: `${contact.fullName} details have been modified.`,
                timer: 2000,
                showConfirmButton: false
            });
    }
}}
function setUpdateData(i){
    currentIndex=i
    fullName.value=contactList[i].fullName
    phoneNumber.value=contactList[i].phoneNumber
    address.value=contactList[i].address
    eMail.value=contactList[i].eMail
    group.value=contactList[i].group
    notes.value=contactList[i].notes
    changeProfile.value=""
    isFavorite.checked = contactList[i].isFavorite;
    isEmergency.checked = contactList[i].isEmergency;
    document.getElementById("saveBtn").classList.add("d-none")
    document.getElementById("updateBtn").classList.remove("d-none")
    lightContainer.classList.remove("d-none")
}
function toggleFavorite(index) {
    var contact = contactList[index];
    contact.isFavorite = !contact.isFavorite;
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContacts();
}
function toggleEmergency(index) {
    var contact = contactList[index];
    contact.isEmergency = !contact.isEmergency;
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContacts();
}
function validateName(){
    var regex=/^[A-Z][a-z]*(\s[A-Z][a-z]*)+$/
    if(regex.test(fullName.value)){
        fullName.classList.add("is-valid")
        fullName.classList.remove("is-invalid")
        nameMsg.classList.add("d-none")
        return true
    }else{
        fullName.classList.add("is-invalid")
        fullName.classList.remove("is-valid")
        nameMsg.classList.remove("d-none")
        return false
    }
} 
function validateNumber(){
    var numberRegex=/^01[0-2,5][0-9]{8}$/
    if(numberRegex.test(phoneNumber.value)){
        phoneNumber.classList.add("is-valid")
        phoneNumber.classList.remove("is-invalid")
        phoneMsg.classList.add("d-none")
        return true
    }else{
        phoneNumber.classList.add("is-invalid")
        phoneNumber.classList.remove("is-valid")
        phoneMsg.classList.remove("d-none")
        return false
    }
}
function validateEmail(){
    var emailRegex=/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/
    if(emailRegex.test(eMail.value)){
        eMail.classList.add("is-valid")
        eMail.classList.remove("is-invalid")
        emailMsg.classList.add("d-none")
        return true
    }else{
        eMail.classList.add("is-invalid")
        eMail.classList.remove("is-valid")
        emailMsg.classList.remove("d-none")
        return false
    }
}