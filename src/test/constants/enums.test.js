import {Get_Enum_Description, Get_Enum_Key} from "../../constants/enums";

const type = [
    { key:'Shared Cluster', value:0 },
    { key:'Orgnization Cluster', value:1 }
];

describe("unit testing for enums ", () => {
    it("unit test for Get_Enum_Description", () =>{
        expect(Get_Enum_Description(type, "Shared Cluster"))
    })

    it("unit test for Get_Enum_Key", () =>{
        expect(Get_Enum_Key(type, 1))
    })
})
