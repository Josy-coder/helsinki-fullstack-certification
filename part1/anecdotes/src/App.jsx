import { useState } from 'react'

const App = () => {
    const anecdotes = [
        'If it hurts, do it more often.',
        'Weeks of coding can save you hours of planning.',
        'Walking on water and developing software from a specification are easy if both are frozen.',
        'Programming is 10% writing code and 90% figuring out why it doesn’t work.',
        'To understand recursion, you must first understand recursion.',
        'If debugging is the process of removing software bugs, then programming must be the process of putting them in.',
        'Never test for an error condition you don’t know how to handle.',
        'The code that is the hardest to debug is the code you know cannot possibly be wrong.',
        'Deleted code is debugged code.',
        'Software and cathedrals are much the same — first we build them, then we pray.',
        'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
        'The only way to go fast, is to go well.'
    ]

    const [selected, setSelected] = useState(0)
    const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))

    const nextAnecdote = () => {
        const randomIndex = Math.floor(Math.random() * anecdotes.length)
        setSelected(randomIndex)
    }

    const voteForAnecdote = () => {
        const newVotes = [...votes]
        newVotes[selected] += 1
        setVotes(newVotes)
    }

    const maxVotes = Math.max(...votes)
    const mostVotedIndex = votes.indexOf(maxVotes)

    return (
        <div>
            <h1>Anecdote of the day</h1>
            <div>{anecdotes[selected]}</div>
            <div>has {votes[selected]} votes</div>
            <button onClick={voteForAnecdote}>vote</button>
            <button onClick={nextAnecdote}>next anecdote</button>

            <h1>Anecdote with most votes</h1>
            {maxVotes === 0 ? (
                <div>No votes yet</div>
            ) : (
                <div>
                    <div>{anecdotes[mostVotedIndex]}</div>
                    <div>has {maxVotes} votes</div>
                </div>
            )}
        </div>
    )
}

export default App