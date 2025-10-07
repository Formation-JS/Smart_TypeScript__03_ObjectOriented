export class Person {

  //! Gestion de la visibilité
  //?  TypeScript
  //   - Mot clef : public, private, protected
  //   - Uniquement actif dans le TypeScript
  //?  JavaScript
  //   - public (Par default)
  //   - privé (En nommant le champs « #... »)  
  //     Réelement privé durant le runtime

  //#region Champs
  private _firstname: string;
  private _lastname: string;
  private _pseudo: string | null;
  private _birthdate: Date;
  //#endregion

  //#region Constructeur
  //? Simulation de surcharge de méthode -> En définissant des signatures
  constructor(firstname: string, lastname: string, birthdate: Date);
  constructor(firstname: string, lastname: string, birthdate: Date, pseudo: string);
  constructor(firstname: string, lastname: string, birthdateYear: number, birthdateMonth: number, birthdateDay: number);
  constructor(firstname: string, lastname: string, birthdateYear: number, birthdateMonth: number, birthdateDay: number, pseudo: string);
  constructor(firstname: string, lastname: string, birthdateOrYear: Date | number, pseudoOrMonth: string | number | null = null, day: number | null = null, pseudo: string | null = null) {

    // Initialisation de l'instance
    if (typeof (birthdateOrYear) === 'number' && typeof (pseudoOrMonth) === 'number' && typeof (day) === 'number') {
      this._birthdate = new Date(birthdateOrYear, pseudoOrMonth - 1, day);
      this._pseudo = pseudo;
    }
    else {
      this._birthdate = birthdateOrYear as Date;
      this._pseudo = pseudoOrMonth as string;
    }

    this._firstname = firstname;
    this._lastname = lastname;

    // Liaison explicite du context "this"
    // -> Renvoi d'une copie de la fonction lié à la classe
    this.sayThanks = this.sayThanks.bind(this);
  }
  //#endregion

  //#region Encapsulation
  public get firstname(): string {
    return this._firstname;
  }

  public set firstname(value: string) {
    this._firstname = value;
  }

  public get lastname(): string {
    return this._lastname;
  }

  public set lastname(value: string) {
    this._lastname = value;
  }

  public get pseudo(): string | null {
    return this._pseudo;
  }

  public set pseudo(value: string | null) {
    this._pseudo = value;
  }

  public get birthdate(): Date {
    return this._birthdate;
  }

  public set birthdate(value: Date) {
    this._birthdate = value;
  }
  
  public get fullname() : string {
    return this.firstname + ' ' + this.lastname;
  }
  //#endregion

  //#region Méthode (Le contexte "this")
  
  // - Méthode simple (Attention au mot clef "this")
  sayHello() {
    console.log(this);
    alert(`${this.firstname} ${this.lastname} dit bonjour !`);
  }

  // - Méthode avec fonction fléché (Liaison de context "this")
  sayGoodBye = () => {
    console.log(this);
    alert(`${this.firstname} ${this.lastname} dit au revoir !`);
  }

  // - Méthode "classique" avec une liaison forte avec le mot clef "this" via la fonction "bind" dans constructeur
  sayThanks() {
    console.log(this);
    alert(`${this.firstname} ${this.lastname} dit merci ♥`);
  }

  //#endregion

  //#region Méthode (La surcharge)
  public eat(meal : string ): void;
  public eat(meal: string, dessert: string): void;
  public eat(meals : string[]): void;
  public eat(mealOrMeals : string | string[], dessert: string | null = null) : void {

    const meals = Array.isArray(mealOrMeals) ? mealOrMeals : [mealOrMeals];

    meals.forEach((meal) => {
      alert(`${this.fullname} mange ${meal}`);
    });

    if(dessert) {
      alert(`${this.fullname} fini par ${dessert}`);
    }
  }
  //#endregion
};
