export class Premiumdetails {
    memberName:string|undefined;
    dob:Date|undefined;
    ageAfterNextBirthday:number|undefined;
    usualOccupation:string|undefined;
    sumInsured:number|undefined;
    monthlyPremium:number|undefined;

    constructor();
    constructor(memberName:string,dob:Date,ageAfterNextBirthday:number,usualOccupation:string,sumInsured:number);
    constructor(memberName?:string,dob?:Date,ageAfterNextBirthday?:number,usualOccupation?:string,sumInsured?:number)
    {
        this.memberName=memberName;
        this.dob=dob;
        this.ageAfterNextBirthday=ageAfterNextBirthday;
        this.usualOccupation=usualOccupation;
        this.sumInsured=sumInsured;
    }
}
