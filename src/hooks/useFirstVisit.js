import { useState, useEffect } from 'react'

export function useFirstVisit() {
    const [isFirstVisit, setIsFirstVisit] = useState(true)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const hasVisited = localStorage.getItem('morph_visited')
        setIsFirstVisit(!hasVisited)
        setIsLoading(false)
    }, [])

    const markAsVisited = () => {
        localStorage.setItem('morph_visited', 'true')
        setIsFirstVisit(false)
    }

    return { isFirstVisit, isLoading, markAsVisited }
}
