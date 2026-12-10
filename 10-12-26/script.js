    class Car1 {
        constructor(name, year) {
            this.name = name;
            this.year = year;
        }
    }
    const myCar1 = new Car1("Ford", 2010);
    const myCar2 = new Car1("Audi", 2019);

    document.getElementById("demo1").innerHTML = myCar1.name + " " + myCar1.year;
    document.getElementById("demo2").innerHTML = myCar1.year + " " + myCar2.year;

    // class -- A blueprint for creating objects
    //Constructor -- Initialise object properties
    //extends -- inherits another class
    //super() calls the parent class constructor

    class Car {
        constructor(brand) {
            this.carname = brand;
        }
        present() {
            return 'I HAVE A ' + this.carname;
        }
    }
    //oops check again
    class Model extends Car {
        constructor(brand, mod) {
            super(brand);
            this.model = mod;
        }
        show() {
            return this.present() + ' it is a ' + this.model;
        }
    }

    const myCar = new Model("Ford", "Mustang");

    document.getElementById("demo3").innerHTML = myCar.show();

    // class Car {
    //     constructor(brand) {
    //         this._carname = brand;

    //     }
    //     set carname(x) {
    //         this._carname = x;

    //     }
    //     get carname() {
    //         return this._carname

    //     }
    // }

    // const myCarr = new Car("Ford");
    // myCarr.carname = "Volvo";
    // document.getElementById("demo4").innerHTML = myCarr.carname;




    class Carrr {
        constructor(name) {
            this.name = name;
        }
        static hello() {
            return "Hello";
        }
    }

    const myCarrr = new Car("Ford");


    document.getElementById("demo5").innerHTML = Carrr.hello();


    document.getElementById("demo6").innerHTML = "A";
    document.getElementById("demo6").innerHTML += "B";
    document.getElementById("demo6").innerHTML += "C";

    document.getElementById("demo7").innerHTML = "A";

    setTimeout(function() {
        document.getElementById("demo7").innerHTML += "B";
    }, 7000);
    document.getElementById("demo7").innerHTML += "C";
    setTimeout(function() {
        document.getElementById("demo12").innerHTML += "D";
    }, 4000);

    function myFirst() {
        return "Hello";
    }

    function mySecond() {
        return "Bye";
    }
    document.getElementById("demo8").innerHTML = mySecond() + " " + myFirst();


    function wait() {
        let i = 2e9;
        while (--i > 0);
    }

    wait();
    document.getElementById("demo9").innerHTML = "Done";

    function calculate(x, y, operation) {
        return operation(x, y);
    }

    function add(a, b) {
        return a + b;
    }

    let result = calculate(5, 3, add);

    document.getElementById("demo10").innerHTML = result;
    setTimeout(function() {
        myDisplay("Finished")
    }, 5000);

    function myDisplay(text) {
        document.getElementById("demo11").innerHTML = text;
    }