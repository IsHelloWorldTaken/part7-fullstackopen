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
  }, [])

  const addAnecdote = (newAnecdoteObject) => {
    anecdoteService
      .createNew(newAnecdoteObject)
      .then(response => {
        setAnecdotes([ ...anecdotes, response ])
      })
  }

  return { anecdotes, addAnecdote }
}