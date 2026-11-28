export const storyConfig = {
  title: 'Next Chyaa Is Pending',
  friendName: 'Natasha',
  narratorName: 'Abishek',
  nicknames: ['Abi', 'Roh'],
  audioFile: 'audio/after-class.wav' as string | null,
}

export const signature = storyConfig.nicknames.join(' / ')
export const localAsset = (path: string) =>
  import.meta.env.BASE_URL + path.split('/').map(encodeURIComponent).join('/')
