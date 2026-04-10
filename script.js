const students = [
{ FullName:"Rama", RollNo:"21CSE001", MobileNo:"9876543210", Department:"CSE"},
{ FullName:"Ramya", RollNo:"21ECE002", MobileNo:"9123456780", Department:"ECE"},
{ FullName:"Triveni", RollNo:"21EEE003", MobileNo:"9012345678", Department:"EEE"},
{ FullName:"Sameera", RollNo:"21ME004", MobileNo:"9345678123", Department:"Mechanical"},
{ FullName:"Dilshad", RollNo:"21CIV005", MobileNo:"9456781234", Department:"Civil"},
{ FullName:"Jasmin", RollNo:"21CSE006", MobileNo:"9567812345", Department:"CSE"},
{ FullName:"Teja", RollNo:"21ECE007", MobileNo:"9678123456", Department:"ECE"},
{ FullName:"Ibrahim", RollNo:"21EEE008", MobileNo:"9781234567", Department:"EEE"},
{ FullName:"Vinay", RollNo:"21CIV009", MobileNo:"9892345678", Department:"Civil"},
{ FullName:"Sharukh", RollNo:"21ME010", MobileNo:"9903456789", Department:"Mechanical"}
];
const btn = document.querySelector("#btn");
const tbody = document.querySelector("#tbodyEle");
btn.addEventListener("click",()=>{
    students.forEach((student,index)=>{
        let tr=document.createElement("tr");
        tr.innerHTML=`
        <td>${index+1}</td>
        <td>${student.FullName}</td>
        <td>${student.RollNo}</td>
        <td>${student.MobileNo}</td>
        <td>${student.Department}</td>
`;
tbody.appendChild(tr);
});
});