alert("خوش آمدید");
let fullName = prompt("نام و نام خانوادگی خود را وارد کنید ... .");
document.writeln(`<h1> fullName is : ${fullName} </h1>`);
let clock = +prompt("چند ساعت کار در هفته مد نظرتان هست...؟");
document.writeln(`<h1> clock : ${clock} </h1>`);
let tax = "100$ in month";
document.writeln(`<h1> tax is : ${tax} </h1>`);
let degree = prompt("درجه تحصیلی تان را وارد کنید... .");
level=""
if (degree === "دکترا" || degree === "phd") {
  level = "phd";
  document.writeln(`<h1> degree is : ${level} </h1>`);
} else if (
  degree === "ارشد" ||
  degree === "کارشناسی ارشد" ||
  degree === "فوق لیسانس" ||
  degree === "master"
) {
  level = "master";
  document.writeln(`<h1> degree is : ${level} </h1>`);
} else if (
  degree === ("لیسانس" || degree === "کارشناسی" || degree === "bachlor")
) {
  level = "bachlor";
  document.writeln(`<h1> degree is : ${level} </h1>`);
} else if (degree === "دیپلم" || degree === "diploma") {
  level = "diploma";
  document.writeln(`<h1> degree is : ${level} </h1>`);
} else {
  document.writeln(
    `<h1> چیزی را درمورد درجه تحصیلی اشتباه وارد کرده اید... دوباره امتحان کنید.</h1>`
  );
}
