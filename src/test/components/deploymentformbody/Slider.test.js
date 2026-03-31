import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { Slider, Handle, Track } from "../../../components/deploymentformbody/Slider";
import {
    Handles,
    Rail,
    Slider as ReactSlider,
    Tracks,
} from "react-compound-slider";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const sliderProps = {
    min: 5,
    max: 100,
    step: 5,
    values: {},
    onUpdate: jest.fn(),
    onChange: jest.fn(),
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<Slider {...initialProps} {...props} />);
    return comp;
};

describe("Slider component", () => {
    let component
    beforeEach(() => {
        component = setup({
            ...sliderProps
        })
    })

    it("should render React Slider", () => {
        const wrapper = component.find(ReactSlider)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct  step prop to React Slider", () => {
        const wrapper = component.find(ReactSlider)
        expect(wrapper.props().step).toBe(sliderProps.step)
    })

    it("should pass correct domain prop to React Slider", () => {
        const wrapper = component.find(ReactSlider)
        expect(JSON.stringify(wrapper.props().domain)).toBe(JSON.stringify([sliderProps.min, sliderProps.max]))
    })

    it("should pass correct values prop to React Slider", () => {
        const wrapper = component.find(ReactSlider)
        expect(JSON.stringify(wrapper.props().values)).toBe(JSON.stringify([sliderProps.values]))
    })

    it("React Slider onUpdate event", () => {
        const wrapper = component.find(ReactSlider)
        wrapper.props().onUpdate()
        expect(sliderProps.onUpdate).toHaveBeenCalled()
    })

    it("React Slider onChange event", () => {
        const wrapper = component.find(ReactSlider)
        wrapper.props().onChange()
        expect(sliderProps.onChange).toHaveBeenCalled()
    })

    it("should render Rail component", () => {
        const wrapper = component.find(Rail)
        expect(wrapper.length).toBe(1)
        wrapper.props().children({getRailProps:jest.fn})
    })

    it("should render Handle component", () => {
        const wrapper = component.find(Handles)
        expect(wrapper.length).toBe(1)
        const handleComponent = shallow(wrapper.props().children({getHandleProps:jest.fn, handles:[{id:1}]}))
        const handle = handleComponent.find(Handle)
        expect(handle.length).toBe(1)
    })

    it("should render Tracks component", () => {
        const wrapper = component.find(Tracks)
        expect(wrapper.length).toBe(1)
        const trackComponent= shallow(wrapper.props().children({getTrackProps:jest.fn, tracks:[{id:1}]}))
        const track = trackComponent.find(Track)
        expect(track.length).toBe(1)
    })
})

describe("Track component", () =>{
    const source={percent:10}
    const target={percent:10}
    const getTrackProps = jest.fn()
	let comp 
    beforeEach(() =>{
     comp = shallow(<Track source={source} target={target} getTrackProps={getTrackProps}/>)
    })

    it("should call maincontainer without error ", () =>{ 
     const mainContainer = findByTestAttr(comp, "container")
     expect(mainContainer).toHaveLength(1)
    })	
}) 

describe("Handle component", () =>{
    const domain= ["1","2"]
    const handle= {id:1, value:1, percent:10}
    const getHandleProps = jest.fn()
	let comp 
    beforeEach(() =>{
     comp = shallow(<Handle domain={domain} handle={handle} getHandleProps={getHandleProps}/>)
    })

    it("should call maincontainer without error ", () =>{ 
     const mainContainer = findByTestAttr(comp, "main-container")
     expect(mainContainer).toHaveLength(1)
    })	
}) 