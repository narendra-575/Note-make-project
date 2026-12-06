import { useState } from 'react';
import '../stylesheet/section1.css';

const Section1 = () => {

    const [Title, setTitle] = useState('')
    const [detail, setdetail] = useState('')
    const [Task, setTask] = useState([])

    const submithandler = (e) => {
        e.preventDefault();

        const copytask = [...Task]
        copytask.push({ Title, detail })
        setTask(copytask)


        setTitle('');
        setdetail('');
    }

    const deletenote = (idx) => {
        const deletetask = [...Task];

        deletetask.splice(idx, 1)
        setTask(deletetask);
    }

    return (
        <div className="hero">
            <div className="note">
                <form onSubmit={(e) => {
                    submithandler(e)
                }}>
                    <input type="text" placeholder="Enter Note Heading"
                        value={Title}
                        onChange={(e) => {
                            setTitle(e.target.value)
                        }}
                    />
                    <textarea placeholder="Add Discription" name="" id=""
                        value={detail}
                        onChange={(e) => {
                            setdetail(e.target.value)
                        }}
                    > </textarea>
                    <button>Add Note</button>
                </form>
                <div className='bottom'>
                    <h1>Your Notes</h1>
                    <div className='pencil' id='reso'>
                        {Task.map(function (elem, idx) {
                            return <div key={idx} className='pen'>
                                <button id='del' onClick={() => {
                                    deletenote(idx)
                                }}>Delete</button>
                                <div className='oper'>
                                    <h3>{elem.Title}</h3>
                                    <p>{elem.detail}</p>
                                </div>
                            </div>
                        })}
                    </div>
                </div>
            </div>
        </div>


    )
}
export default Section1;