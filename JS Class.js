class employee{
    constructor(name,year){
        this.name = name;
        this.year = year;
    }
    age(){
        let date = new Date();
        return date.getFullYear() - this.year;
    }
}
let e1 = new employee("Nirvhaan", 2016)
let e2 = new employee("Yuvvaan", 2016)
let e3 = new employee("Kairaa", 2014)
document.getElementById("e1").innerHTML = "Name:"+e1.name+" Age:"+e1.age();
document.getElementById("e2").innerHTML = "Name:"+e2.name+" Age:"+e2.age();
document.getElementById("e3").innerHTML = "Name:"+e3.name+" Age:"+e3.age();