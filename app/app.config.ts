export default defineAppConfig({
  site: {
    name: 'Meow Chen',
    fullName: 'Wei-Lun Chen',
    email: 'alan5899f@gmail.com',
    github: 'https://github.com/alan5899f',
    linkedin: 'https://www.linkedin.com/in/wei-lun-chen-604433249',
    resume: '', // 履歷 PDF 放到 public/ 後填入路徑，例如 '/resume.pdf'；留空就不顯示按鈕
    roles: ['iOS Developer', 'Android Developer', 'Web Developer', 'Baseball Lover'],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'TCA', 'Kotlin', 'Jetpack Compose', 'Vue.js', 'Nuxt', 'Python', 'Git', 'Xcode', 'Figma'],
    stats: [
      { value: 5, suffix: '', label: '款上架 App Store 的 App' },
      { value: 5, prefix: 'Top ', label: '最佳 App Store 參考排名' },
      { value: 3, suffix: '', label: '個平台：iOS、Android、Web' },
    ],
    skills: [
      { group: 'iOS', items: ['Swift', 'SwiftUI', 'UIKit', 'TCA', 'RxSwift', 'App Store 上架'] },
      { group: 'Android', items: ['Kotlin', 'Jetpack Compose', 'MVI'] },
      { group: 'Web', items: ['Vue.js', 'Nuxt', 'JavaScript', 'Node.js', 'Netlify'] },
      { group: '其他', items: ['Python', 'Unity', 'Git', 'fastlane', 'Figma'] },
    ],
    experience: {
      work: [
        { when: '[2024 – 現在]', title: '[職稱，例如：iOS 工程師]', org: '[公司名稱]', desc: '[負責的產品與成果，一到兩句]' },
        { when: '[年份] – 現在', title: '獨立開發者', org: 'Side Projects', desc: '上架 5 款 iOS App，其中領養之家曾達 App Store 參考排名前 5。' },
      ],
      edu: [
        { when: '[年份]', title: '[科系]', org: '[學校名稱]', desc: '[校隊、社團或專題]' },
      ],
    },
    faq: [
      { q: '你有接案嗎？', a: '[依你的狀況填寫，例如：目前可接 iOS App 開發的案子。]' },
      { q: '多久會回覆？', a: '[例如：通常 2 個工作天內回覆。]' },
      { q: '可以請你分享開發經驗嗎？', a: '[例如：歡迎邀請演講或技術分享，請在訊息中說明時間與主題。]' },
    ],
  },
})
