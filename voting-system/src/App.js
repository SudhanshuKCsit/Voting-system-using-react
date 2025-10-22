import React, { useState } from "react";
import Header from "./UserInterface/Header";
import VotingForm from "./UserInterface/VotingForm";
const App = () => {
  const [users, setUsers] = useState([
    { id: "1", name: "Suresh", total: 0 },
    { id: "2", name: "Deepank", total: 0 },
    { id: "3", name: "Abhik", total: 0 },
  ]);
  const [votes, setVotes] = useState([]);
  const totalVotes = () => {
    let sum = 0;
    for (let i = 0; i < users.length; i++) {
      sum += users[i].total;
    }
    return sum;
  };
  const handleVote = (studentName, selectedMonitor) => {
    const updatedUsers = users.map((user) => {
      if (user.name === selectedMonitor) {
        return { ...user, total: user.total + 1 };
      }
      return user;
    });
    setUsers(updatedUsers);
    const newVote = {
      id: Math.random().toString(),
      student: studentName,
      monitor: selectedMonitor,
    };
    setVotes([...votes, newVote]);
  };
  const handleDelete = (id, monitorName) => {
    setVotes(votes.filter((vote) => vote.id !== id));
    const updatedUsers = users.map((user) => {
      if (user.name === monitorName) {
        return { ...user, total: user.total - 1 };
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  return (
    <>
      <Header total={totalVotes()} />
      <VotingForm
        users={users}
        votes={votes}
        onVote={handleVote}
        onDelete={handleDelete}
      />
    </>
  );
};

export default App;
