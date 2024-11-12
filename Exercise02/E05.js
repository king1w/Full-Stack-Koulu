class Person {
    constructor(name, age, phone, email) {
      this.name = name;
      this.age = age;
      this.phone = phone;
      this.email = email;
    }
    incrementAge() {
      this.age += 1;
    }
    displayInfo() {
      console.log(`Nimi: ${this.name}`);
      console.log(`Ikä: ${this.age}`);
      console.log(`numero: ${this.phone}`);
      console.log(`email: ${this.email}`);
    }
  }
  
  const person1 = new Person('Jere', 23, '0409347815', 'Jere.masa@hasu.fi');
  const person2 = new Person('bily', 30, '0555234211', 'bilySanchew@jekku.com');
  const person3 = new Person('Sami', 22, '041116789', 'sami.susi@elain.com');
  
  person1.incrementAge();
  person2.incrementAge();
  person3.incrementAge();
  
  console.log("Henkilö 1:");
  person1.displayInfo();
  
  console.log("\nHenkilö 2:");
  person2.displayInfo();
  
  console.log("\nHenkilö 3:");
  person3.displayInfo();
  