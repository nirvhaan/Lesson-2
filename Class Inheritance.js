class car
{
    constructor(brand){ this.name = brand}
    fav() {
        return "I have a " + this.name;
    }
}
class car1 extends car{
    constructor(brand, model){
        super(brand)
        this.model = model;
    }
    show(){
        return this.fav() + ' , It is a ' + this.model;
    }
}
let mycar = new car1("Mercedes Benz","Range Rover")
document.getElementById("r1").innerHTML = mycar.fav()
document.getElementById("r2").innerHTML = mycar.show()