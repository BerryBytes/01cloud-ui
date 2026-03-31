import ToastConfig,{clearNotifications} from "../../../components/toast/Toast";

describe("unit test for toast component", () => {

    it("toast for default", ()=>{
        expect(ToastConfig.default("toast message"))
    })

    it("toast for success", () => {
        expect(ToastConfig.success("success", 4000))
    })

    it("toast for info", () => {
        expect(ToastConfig.info("info", 4000))
    })

    it("toast for warning", () => {
        expect(ToastConfig.warn("warning", 4000))
    })

    it("toast for error", () => {
        expect(ToastConfig.error("error", 4000))
    })


    it("unit test for clearNotifications function", () =>{
    expect(clearNotifications())
    })
})