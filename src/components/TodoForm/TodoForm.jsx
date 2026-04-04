import {Form, Button} from "react-bootstrap";
import Input from "../FormComponents/Input";
import {useState} from "react";
import {initialValues, inputs} from "./formConfig.js";


const TodoForm = ({onSubmit}) => {
    const [data, setData] = useState({...initialValues});
    const [canSubmit, setCanSubmit] = useState(false);



    const handleChange = ({target}) => {
        const dataCopy = {...data};

        dataCopy[target.name] = target.value;
        setData(dataCopy);

        const shouldSubmit = Object
            .keys(dataCopy)
            .reduce((acc, key) => dataCopy[key] === '' ? false : acc, true)

        setCanSubmit(shouldSubmit)
    }


    const handleSubmit = (event) => {
        event.preventDefault();
        if(!canSubmit) return;

        onSubmit(data);
        setData({...initialValues});
        setCanSubmit(false)
    }

    return (
        <div>
            <h3>Todo Form</h3>
            <hr/>
            <Form onSubmit={handleSubmit}>
                {inputs.map(({id, name, ...rest}) => (
                    <Input
                        {...rest}
                        name={name}
                        value={data[name]}
                        key={id}
                        onChange={handleChange}
                    />
                ))}

                <Button disabled={!canSubmit} type='submit'>Submit</Button>
            </Form>
        </div>
    );
};

export default TodoForm;