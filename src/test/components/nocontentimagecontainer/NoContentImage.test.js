import React from "react";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import NoContentImage from "../../../components/nocontentimagecontainer/NoContentImage";

configure({ adapter: new Adapter() });

const alt = "alternate";
const message = "Message"
const imageSource = {
    default: "/images/infographics/no_proj_new.svg",
    project: "/images/infographics/no_proj_new.svg",
    env: "/images/infographics/no_proj_new.svg",
    app: "/images/infographics/no_proj_new.svg",
    "404": "/images/infographics/new_404.svg",
    "search": "/images/infographics/no_proj_new.svg",
    "support": "/images/infographics/no_proj_new.svg",
}

const setup = (props) => {
    let _props = {
        ...props,
    };
    return mount(<NoContentImage {..._props} />);
};

describe("NoContentImage component", () => {
    let component = setup({});

    it("should render the grid with image", () => {
        const wrapper = findByTestAttr(component, "image-grid");
        expect(wrapper.length).toBeGreaterThanOrEqual(1);
    });

    it("should pass correct className to grid", () => {
        const wrapper = findByTestAttr(component, "image-grid").at(0)
        expect(wrapper.props().className).toBe("imgGrid")
    })

    it("should render image tag", () => {
        const image = findByTestAttr(component, "no-content-image")
        expect(image.length).toBeGreaterThanOrEqual(1)
    })

    it("should pass correct className to image tag", () => {
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().className).toBe("defaultImg")
    })

    it("should pass default src to image if no type is sent as props", () => {
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource.default)
    })

    it("should pass correct src for type project", () => {
        component = setup({
            type: "project"
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource.project)
    })

    it("should pass correct src for type app", () => {
        component = setup({
            type: "app"
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource.app)
    })

    it("should pass correct src for type env", () => {
        component = setup({
            type: "env"
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource.env)
    })

    it("should pass correct src for type 404", () => {
        component = setup({
            type: "404"
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource["404"])
    })

    it("should pass correct src for type search", () => {
        component = setup({
            type: "search"
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().src).toBe(imageSource["search"])
    })

    it("should pass correct alt for image if alt is passed as prop", () => {
        component = setup({
            alt,
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().alt).toBe(alt)
    })

    it("should pass default alt for image if alt is not passed as prop", () => {
        const module = "module"
        component = setup({
            module,
            alt: null,
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().alt).toBe(`No ${module}`)
    })

    it("should pass default alt for image if alt is not passed as prop but module is passed", () => {
        component = setup({
            module: null,
        })
        const image = findByTestAttr(component, "no-content-image")
        expect(image.props().alt).toBe("No content")
    })

    it("should pass correct children as paragraph", () => {
        component = setup({
            message
        })
        const m = findByTestAttr(component, "message-container")
        expect(m.text()).toBe(message)
    })

    it("should pass correct children as paragraph if no message passed", () => {
        component = setup({
            message: null
        })
        const m = findByTestAttr(component, "message-container")
        expect(m.text()).toBe("No content found")
    })

    it("should pass correct children as paragraph if no message passed but module passed", () => {
        const module = "module"
        component = setup({
            module,
        })
        const m = findByTestAttr(component, "message-container")
        expect(m.text()).toBe("No " + module + " found")
    })

});
