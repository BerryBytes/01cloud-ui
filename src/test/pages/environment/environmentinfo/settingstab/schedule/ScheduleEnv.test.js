import React from "react";
import {ScheduleEnv} from "../../../../../../pages/environment/environmentinfo/settingstab/schedule/ScheduleEnv";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { Provider } from "react-redux";
import createStore from "../../../../../../redux/createStore";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { act } from "react-dom/test-utils";

import {ScheduleFrequency} from "../../../../../../pages/environment/environmentinfo/settingstab/schedule/ScheduleEnv";

configure({ adapter: new Adapter() });

const {store} = createStore();

const updateEnvSchedule = jest.fn();
const fetchScheduleLog = jest.fn();

const environmentDetails ={
    id: 5176,
    schedules:{
        created_at: "2022-05-18T10:54:07.599870794Z",
        enabled: true,
        start: "3 0 * * *",
        stop: "3 0 * * *",
        time_zone: "Etc/GMT",
    },
}

const setUp = (props = {}) => {
    const initialProps = {
        isHelmEnv:false,
        envRole:{
            name: "Admin",
        },
        updateEnvSchedule,
        environmentDetails,
        envScheduleLogs: [],
        fetchScheduleLog,
        helmEnvironmentDetails:null,
        ...props,
    }

    const component = mount(<Provider store={store}><ScheduleEnv classes={{}} t={() => ""} {...initialProps} /></Provider>)

    return component;
}

describe("test case for scheduleEnv component", () => {
    let component;
    
    beforeEach(() => {
        component = setUp();
    })
    
    it('main container should render without error',  () => {
        const mainContainer = findByTestAttr(component, "schedulerTabContainer");
        expect(mainContainer.length).toBe(1);
    })

    it("form control label should render without error", () => {
        component = setUp({isHelmEnv:true,
            helmEnvironmentDetails:"test",
            environmentDetails:{
                schedules:{
                    enabled:true,
                } 
            }

        });
        const formCtrl = findByTestAttr(component, "switch").first();
        expect(formCtrl.length).toBe(1)
    })

    describe("form control switch on change", () => {
        beforeEach(() => {
            const formCtrl = findByTestAttr(component, "enable-scheduler").first();
            act(() => {
                formCtrl.props().onChange({target: {checked: true}});
            })
            component.update();
        })

        it("should render main frequency container", ()=> {
            const freq = findByTestAttr(component, "frequency").first();
            expect(freq.length).toBe(1);
        })

        it("frequency select onChange", () => {
            const freqSelect = findByTestAttr(component, "select-frequency").first();
            act(() => {
                freqSelect.props().onChange({target:{value:'test'}});
            });
    })

    it("corn grid stop should render", () => {
        const cronGridStop = findByTestAttr(component, "cron-grid-stop").first();
        expect(cronGridStop.length).toBe(1);
    })

    it("corn freq stop on updateExpression", () => {
        const cronFreqStop = findByTestAttr(component, "corn-freq-stop").first();
        act(() => {
            cronFreqStop.props().updateExpression({target:{value:"test"}})
        })
    })

    it("corn grid start should render", () => {
        const cronGridstart = findByTestAttr(component, "cron-grid-start").first();
        expect(cronGridstart.length).toBe(1);
    })

    it("corn freq start on updateExpression", () => {
        const cronFreqstart = findByTestAttr(component, "corn-freq-start").first();
        act(() => {
            cronFreqstart.props().updateExpression({target:{value:"test"}})
        })
    })
});

it("save button onClick", () => {
    const saveBtn = findByTestAttr(component, "save-btn").first();
    act(() => {
        saveBtn.props().onClick();
    });
})

});

const updateExpression = jest.fn();

const setScheduleFreq = (props={}) => {
    const initialProps = {
        updateExpression,
        frequency: 3,
        initialExpression: "10 0 * * *",
        ...props,
    }

    const component = mount(<Provider store={store}><ScheduleFrequency classes={{}} t={() => ""} {...initialProps} /></Provider>)

    return component;
}

describe("should render main component without error", () => {
    let component;
    beforeEach(() => {
        component = setScheduleFreq();
    });

    it("should render schedular frequncy component", () => {
        const scheduleFreq = findByTestAttr(component, "scheduler-freq-main").first();
        expect(scheduleFreq.length).toBe(1);
    })

    it("select date onChange", () => {
        component = setScheduleFreq({
            initialExpression:"10 0 1 * *"
        });
        const selectDate = findByTestAttr(component, "select-date").first();
        act(() => {
            selectDate.props().onChange({target: {value: "test"}});
        })
    })

    it("when frequency value is 2 ", () => {
        component=setScheduleFreq({frequency:2});
        const selectDay = findByTestAttr(component, "select-day").first();
        act(() => {
            selectDay.props().onChange({target: {value: "test"}});
        });
    })

    describe("if frequency is not 3, 2 and 4", () =>{
        beforeEach(()=>{
            component = setScheduleFreq({frequency:5});
        })

        it("select hour on change", () => {
            const selectHour = findByTestAttr(component, "select-hour").first();
            act(() => {
                selectHour.props().onChange({target: {value: "test"}});
            });
        })

        it("select minute on change", () => {
            const selectHour = findByTestAttr(component, "select-minute").first();
            act(() => {
                selectHour.props().onChange({target: {value: "test"}});
            });
        })
    })

    it("when frequency is 4", () => {
        component = setScheduleFreq({frequency:4,
            initialExpression:"10 0 * * 2"
        });
        const expInput = findByTestAttr(component, "cron-expression-input").first();
        act(() => {
            expInput.props().onBlur({target: {value: "test"}});
        });
        expect(updateExpression).toHaveBeenCalled();
    })

    it("when frequency is 4", () => {
        component = setScheduleFreq({frequency:4,
            initialExpression:"10 0 * * 2",
            isHelmEnv:true,
            helmEnvironmentDetails:"test",
        });
        const expInput = findByTestAttr(component, "cron-expression-input").first();
        act(() => {
            expInput.props().onChange({target: {value: "test"}});
        });
        expect(updateExpression).toHaveBeenCalled();
    })
})
