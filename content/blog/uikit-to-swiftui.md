---
title: 從 UIKit 到 SwiftUI：轉換的心路歷程
description: 分享從 UIKit 轉到 SwiftUI 開發的經驗，包含兩者的差異、學習曲線，以及什麼時候該選擇哪一個框架。
date: 2025-12-01
category: ios
tags: [Swift, SwiftUI, UIKit]
---

身為一個長期使用 UIKit 開發 iOS App 的工程師，轉換到 SwiftUI 對我來說是一段既興奮又充滿挑戰的旅程。這篇文章想分享我在這個過程中學到的事情。

## 為什麼決定轉換？

SwiftUI 自 2019 年推出以來，經過多年的迭代已經越來越成熟。Apple 也在持續投入資源，讓 SwiftUI 成為未來 iOS 開發的主要框架。對我來說，轉換不只是學習新技術，更是為了跟上產業趨勢。

## 兩者的核心差異

UIKit 是命令式（Imperative）的開發方式，你需要告訴系統每一步該怎麼做。而 SwiftUI 是宣告式（Declarative），你只需要描述你想要什麼，系統會幫你處理細節。這個思維轉換是最大的挑戰。

```swift [ContentView.swift]
struct ContentView: View {
    @State private var count = 0

    var body: some View {
        Button("點了 \(count) 次") { count += 1 }
    }
}
```

## 學習曲線

如果你有 UIKit 的基礎，學習 SwiftUI 會比較快。但要注意的是，不要用 UIKit 的思維去寫 SwiftUI，否則會寫出很彆扭的程式碼。建議從頭學習 SwiftUI 的設計哲學。

## 什麼時候該選哪個？

如果你的專案需要支援 iOS 14 以下，UIKit 還是比較穩定的選擇。如果是新專案且最低版本可以設在 iOS 16 以上，我會推薦使用 SwiftUI。當然，兩者混用也是完全可行的方案。

## 總結

轉換到 SwiftUI 是值得的投資。雖然初期會有陣痛期，但一旦掌握了宣告式的思維，開發效率會大幅提升。希望這篇文章能幫助到正在考慮轉換的你。
