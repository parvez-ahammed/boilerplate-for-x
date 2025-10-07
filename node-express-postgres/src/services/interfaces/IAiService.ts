export default interface IAIService {
    generateStory(title: string, description: string);
    summarizeStory(storyDescription: string);
}
