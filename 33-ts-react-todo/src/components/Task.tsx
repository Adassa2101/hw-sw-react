import {useRef,useState} from "react";

interface TaskProps {
    children: string,
    index: number,
    remove: (index:number) => void,
    update: (index:number,text:string) => void,
}
const Task = ({children, remove, index, update}: TaskProps) => {
    const [isEdit, setIsEdit] = useState(false);
    const textId =useRef<HTMLTextAreaElement>(null);

    const handleClickSave = () => {
        update(index, textId.current!.value);
        setIsEdit(false);
    }

    const handleClickEdit = () => {
        setIsEdit(true);
    }

    const handleClickRemove = () => {
        remove(index);
    }

    if (isEdit) {
        return (
            <div className={'box'}>
                <textarea ref={textId} defaultValue={children}></textarea>
                <button onClick={handleClickSave} className={'btn success'}>Save</button>
            </div>
        )
    } else {
        return (
            <div className={'box'}>
                <div>{children}</div>
                <button onClick={handleClickEdit} className={'btn light'}>Edit</button>
                <button onClick={handleClickRemove} className={'btn red'}>Remove</button>
            </div>
        )
    }
}
export default Task;