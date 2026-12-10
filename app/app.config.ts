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
      { value: 6, suffix: '', label: '款上架 App Store 的 App' },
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
        { when: '2023.11 – 現在', title: 'iOS 工程師', org: '果思設計股份有限公司', desc: '獨立負責多個企業客戶 App 的維護與新功能開發，包含電動車充換電、時尚電商、課程推播與醫療手環藍牙串接；也與另一位工程師合作，用 CoreML 與感測器開發 360° AR 零件掃描辨識。' },
        { when: '2022.11 – 2023.10', title: 'iOS 工程師', org: '定贏傳媒股份有限公司', desc: '在 5 人團隊中負責 iOS 介面與 API 串接，開發的短影音 App 上線後累積 500 萬註冊用戶；也參與 Vue 手機版網頁、交友與課程影音 App 的開發。' },
        { when: '2022 – 現在', title: '獨立開發者', org: 'Side Projects', desc: '目前在 App Store 上架 6 款 App，其中領養之家曾達參考排名前 5；也開源了 UISwifty 這個 CocoaPods 套件。' },
      ],
      edu: [
        { when: '2018 – 2022', title: '資訊傳播科技學系', org: '中國文化大學', desc: '棒球校隊，代表學校打進大專棒球聯賽一般組四強；畢業專題 KILOGO 獲得第二名，負責程式開發。' },
        { when: '證照', title: '技術士證照', org: '勞動部勞動力發展署技能檢定中心', desc: '乙級數位電子、乙級電腦硬體裝修、丙級網頁設計、丙級工業電子、丙級電腦硬體裝修。' },
      ],
    },
    faq: [
      { q: '你有接案嗎？', a: '目前可接 iOS App 開發的案子，歡迎在表單說明需求與時程。' },
      { q: '多久會回覆？', a: '通常一週內會用 Email 回覆。' },
      { q: '可以請你分享開發經驗嗎？', a: '很樂意交流 iOS 開發心得，歡迎在表單選「技術交流」跟我聊聊。' },
    ],
  },
})
