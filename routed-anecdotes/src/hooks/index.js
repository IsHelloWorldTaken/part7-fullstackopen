import { useEffect, useState } from "react"
import anecdoteService from "../services/anecdotes"

export const useField = (type) => {
  const [ value, setValue ] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const reset = () => {
    setValue('')
  }

  return { type, value, onChange, reset }
}

export const useAnecdotes = () => {
  const [ anecdotes, setAnecdotes ] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then(response => setAnecdotes(response))
  }, [setAnecdotes])

  const addAnecdote = (newAnecdoteObject) => {
    anecdoteService
      .createNew(newAnecdoteObject)
      .then(response => {
        setAnecdotes([ ...anecdotes, response ])
      })
  }

  const deleteAnecdote = (id) => {
    anecdoteService
      .remove(id)
      .then(() => {
        setAnecdotes(anecdotes.filter(anecdote => anecdote.id !== id))
      })
  }

  return { anecdotes, addAnecdote, deleteAnecdote }
}