
import process from 'node:process'

export const ifSkipEnglish = (): boolean => {
    return process.env.PW_SKIP_ENGLISH === '1'
}

export const skipEnglishDescription = 'Skipping English tests as the feature will be enabled after spring 2027 exams'
