import React, {useState} from "react";
const VotingForm = (props) =>{
    const [studentName,setStudentName] = useState("");
    const [selectMonitor,setSelectMonitor] = useState(props.users[0].name);
    function studentNameChangeHandler(event){
        event.preventDefault();
        setStudentName(event.target.value);
    }

    function monitorChangeHandler(event){
        setSelectMonitor(event.target.value);
    }
    function voteClickHandler(){
        if(studentName.trim().length === 0) {
            alert("please enter your name before voting");
            return;
        }
        props.onVote(studentName,selectMonitor);
        setStudentName("");
    }
    return (
        <div>
            <div>
                <label htmlFor="username">Student Name</label>
                <input type="text" id="username" value = {studentName} onChange={studentNameChangeHandler}/>
                <label htmlFor="choosemonitor">Choose Monitor:</label>
                <select id="choosemonitor" value = {selectMonitor} onChange={monitorChangeHandler}>
                    {props.users.map((user)=>{
                        return (
                            <option key={user.id} value={user.name}>{user.name}</option>
                        )
                    })}
                </select>
                <button type="submit" onClick={voteClickHandler}>Vote</button>
            </div>
            <h2>Monitor Vote Count</h2>
            {props.users.map((user)=>{
                return (
                    <p key={user.id}>
                        <span>{user.name}</span>
                        Total : {user.total}
                    </p>
                )
            })}

            <h2>Voters List</h2>
            {props.votes.length === 0 && <p>No votes yet</p>}
            {props.votes.map((vote)=>{
                return (
                    <div key={vote.id}>
                        <span>{vote.student}</span>
                        <button onClick={(event)=>{
                            event.preventDefault();
                            props.onDelete(vote.id,vote.monitor);
                        }}>Delete</button>
                    </div>
                )
            })}
        </div>
    )
}

export default VotingForm;