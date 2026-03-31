import {EnvSettingTabs, HelmEnvSettingTabs, OrgSettingTabs} from "../../constants/environmentTabs";

describe("unit testing for environmentTabs ", () => {

    it("EnvSettingTabs when tabname is settings and value is 1", () =>{
        expect(EnvSettingTabs("#settings", { service_type: 1 })) 
    })

    it("EnvSettingTabs when tabname is settings and value is 4", () =>{
        expect(EnvSettingTabs("#settings", { service_type: 4 })) 
     })

    it("EnvSettingTabs when tabname is backup", () =>{
        expect(EnvSettingTabs("#backup", {})) 
    })

    it("EnvSettingTabs when tabname is cicd and value is 2", () =>{
        expect(EnvSettingTabs("#cicd", { service_type: 2 })) 
    })

    it("EnvSettingTabs when tabname is cicd and value is 1", () =>{
        expect(EnvSettingTabs("#cicd", { service_type: 1 })) 
    })

    it("HelmEnvSettingTabs when tabname is settings", () =>{
        expect(HelmEnvSettingTabs("#settings"));
    })

    it("HelmEnvSettingTabs when tabname is backup", () =>{
        expect(HelmEnvSettingTabs("#backup"));
    })

    it("OrgSettingTabs when tabname is admin", () =>{
        expect(OrgSettingTabs("#admin"));
    })
})
