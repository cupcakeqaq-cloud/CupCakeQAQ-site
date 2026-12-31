/* ─────────────────────────────────────────────────────────────
   内容数据文件 —— 由本地后台生成（npm start 后打开 /admin/）
   手改也行，但别删这个文件：删掉就完全回落到 js/i18n.js 的 DICT
   与 commission.html / resources.html 里写死的初始值。

     i18n              只放「改过的」文案 key，覆盖 js/i18n.js 的 DICT；
                       没改过的不要写进来（少写少出错）
     commission.status open | paused | closed → 受理状态面板
     commission.cards  四档例图，数组顺序 = 页面四张卡片顺序；
                        某项为空数组 = 用 commission.html 里写死的那三张
     resources.items   资源页下载项；href 可以写中文文件名，前台自动 URL 编码
   ───────────────────────────────────────────────────────────── */
window.CONTENT = {
  "i18n": {
    "reText": {
      "zh": "资源的下载与使用说明在独立页面，点击下面的按钮进入。",
      "ja": "リソースのダウンロードと使用説明は専用ページにあります。\n下のボタンをクリックして進んでください。",
      "en": "Download and usage instructions for the resources are on a dedicated page.\nPlease click the button below to continue."
    },
    "voiceNote": {
      "zh": "使用前请仔细阅读压缩包内readme文件！请勿倒卖资源、请勿下载后二配并自称配布者/资源作者。",
      "ja": "使用前に、圧縮ファイル内のreadmeファイルをよくお読みください！ リソースの転売は禁止です。ダウンロード後に二次配布したり、配布者・制作者を名乗ったりしないでください。",
      "en": "Please read the readme file inside the archive carefully before use!\nDo not resell the resources. Do not redistribute them after downloading, or claim to be the distributor/creator."
    },
    "cmPriceNote": {
      "zh": "※ 目前各种原因暂未开放PayPal。",
      "ja": "※ 諸事情により、現在PayPalは未対応です。",
      "en": "※ PayPal is currently unavailable for various reasons."
    },
    "cmStatusNote": {
      "zh": "档期随时变动，来问价之前建议先确认目前委托开放状态。",
      "ja": "スケジュールは随時変動するため、お見積もりについてお問い合わせの前に、現在の依頼受付状況をご確認いただくことをおすすめします。",
      "en": "My schedule changes frequently, so before asking for a quote, please check my current commission availability first."
    },
    "cmApply2d": {
      "zh": "国内非平台约稿那么支付方式基本就是走支付宝/微信这两个了，用哪个支付取决于你。\n在本人确认需求并且接受委托后，需要麻烦你先支付全款的10%作为定金，并且按节点计算分批次的支付完所有金钱，以免在委托中途取消合作时出现金钱纠纷。",
      "ja": "支払い方法はPayPalに統一させていただきます。\n内容を確認し、依頼を承諾した後、全額の10%を手付金として先にお支払いいただきます。その後は進行状況に応じて、分割で全額をお支払いいただきます。これは、途中で依頼がキャンセルになった際の金銭トラブルを防ぐためです。",
      "en": "If you would like to request a commission, please send your budget, the type of artwork you would like, and your requirements to my email address. I will reply within one week of receiving your email."
    },
    "cmApply1d": {
      "zh": "国内一般走米画师约稿。\n线下的话可通过邮箱或者私信联系我，邮箱联系建议一口气发完所有要求以及预算，私信可以详谈。",
      "ja": "ご依頼をご希望の場合は、予算・ご希望の作品タイプ・ご要望を私のメールアドレスまでお送りください。メールを受け取り次第、1週間以内にご返信いたします。",
      "en": "If you would like to request a commission, please send your budget, the type of artwork you would like, and your requirements to my email address. I will reply within one week of receiving your email."
    },
    "cmApply2b": {
      "zh": "② 支付方式",
      "ja": "② 支払い方法",
      "en": "② Payment method"
    },
    "cmApply3d": {
      "zh": "确认报价与排期后支付定金，在定金支付完成后我将开始绘制稿件。\n流程一般是草稿 → 上色 → 完稿逐步交付。各个节点的比例看具体情况，一般会在确认要求后的回复邮件里详细说明。",
      "ja": "スケジュールは随時変動するため、お見積もりについてお問い合わせの前に、現在の依頼受付状況をご確認いただくことをおすすめします。",
      "en": "My schedule changes frequently, so before asking for a quote, please check my current commission availability first."
    },
    "voiceNoteTitle": {
      "zh": "使用前请仔细阅读资源readme",
      "ja": "使用前に、リソースのreadmeをよくお読みください。",
      "en": "Please read the resource readme carefully before use."
    },
    "duckAria": {
      "zh": "彩蛋"
    },
    "cmCard1Title": {
      "zh": "精细半身",
      "ja": "こだわり半身",
      "en": "Refined half-body"
    },
    "cmCard1Price": {
      "zh": "¥230~300",
      "ja": "4,800〜6,300円",
      "en": "$32–42"
    },
    "cmCard1Desc1": {
      "zh": "价格区间为单人价，双人需要*2\n例图从新到旧！！",
      "ja": "料金はお一人様分で、2人描く場合は×2です。\nサンプルは新しい順に掲載しています！！",
      "en": "The rate is per character — for two characters, ×2.\nExamples are listed newest to oldest!!"
    },
    "cmCard1Desc2": {
      "zh": "虽然是精细半身但是还是会有一点溢色/线头，手工绘画无法避免，不建议完美主义约orz……",
      "ja": "こだわって仕上げていますが、それでも色ハミや線のヨレはどうしても出てしまいます。手描きならではのものなので、完璧主義の方にはおすすめしませんorz……",
      "en": "Even with the extra polish, there may still be some color bleeding outside the lines or the odd stray stroke — that's just hand-drawn art. Perfectionists may want to pass orz…"
    },
    "cmCard2Title": {
      "zh": "单人胸像",
      "ja": "お一人様バストアップ",
      "en": "Solo bust portrait"
    },
    "cmCard2Price": {
      "zh": "¥180~210",
      "ja": "3,800〜4,400円",
      "en": "$25–29"
    },
    "cmCard2Desc1": {
      "zh": "大概会画到这个位置！\n标价区间为单人，双人的话也是需要*2哦( *￣ 3￣*)♡",
      "ja": "だいたいこの位置まで描きます！\n料金はお一人様分で、2人の場合は×2ですよ( *￣ 3￣*)♡",
      "en": "I'll draw roughly down to here!\nThe price is per character; for two characters it's ×2 as well ( *￣ 3￣*)♡"
    },
    "cmCard2Desc2": {
      "zh": "btw例图好像都是抱着东西的但是避免引起误会：抱娃要加钱哦(;∀;)，当然具体加多少看情况私信！简单的不会加很多",
      "ja": "ちなみに、サンプルはどれも何かしら抱っこしている構図ですが、誤解のないように先にお伝えしておくと、ぬいぐるみを抱っこさせる場合は追加料金です(;∀;)。金額は内容によって変わるので、お気軽にDMでご相談ください！簡単なものならそんなに高くなりません。",
      "en": "By the way, the examples all happen to feature something being held. Just so there's no misunderstanding: adding a plushie costs extra (;∀;). The exact amount depends on the details, so feel free to DM me! Simple ones won't add much."
    },
    "cmCard3Title": {
      "zh": "钞一个摸鱼头",
      "ja": "お手軽らくがきヘッド（優先枠）",
      "en": "Priority doodle headshot"
    },
    "cmCard3Price": {
      "zh": "¥70~80",
      "ja": "1,500〜1,700円",
      "en": "$10–11"
    },
    "cmCard3Desc1": {
      "zh": "其实是橱窗业务而且价格比这里标的低，没钱吃拼好饭的时候会开",
      "ja": "サクッと描くらくがきヘッドです。お財布が寂しいときや、ごはん代がちょっと足りないときに受付を開きます。",
      "en": "A quick, casual doodle headshot. I open slots when my wallet is feeling a little empty — or when I'm short on lunch money."
    },
    "cmCard3Desc2": {
      "zh": "这里标的是钞价，想吃这种但是我没开橱窗的话带邀请也行！",
      "ja": "こちらに載せているのは優先枠の料金です。描いてほしいけど受付を開いていない場合は、招待を送っていただいても大丈夫です！",
      "en": "The price here is the priority rate. If you'd like one while my slots are closed, feel free to send me an invite!"
    },
    "cmCard4Title": {
      "zh": "如果你喜欢这种……",
      "ja": "もしこういうのがお好きなら……",
      "en": "If this is your kind of thing…"
    },
    "cmCard4Price": {
      "zh": "¥50~9999",
      "ja": "1,100〜210,000円",
      "en": "$7–1,400"
    },
    "cmCard4Desc1": {
      "zh": "实验性太强了非常看发挥！！我本人也不能保证一定能画出来……而且基本就是草稿上色不包细化，精细度会非常低",
      "ja": "かなり実験的な内容なので、仕上がりはそのときの気分に大きく左右されます！！必ず描けるという保証もできません……しかも基本はラフに色を乗せるだけで、細かい描き込みはありません。完成度はかなり低めです。",
      "en": "This tier is quite experimental — how it turns out depends heavily on my mood and inspiration at the time!! I can't guarantee I'll be able to draw it… On top of that, it's basically a colored rough sketch with no extra refinement, so the finish level is going to be pretty low."
    },
    "cmCard4Desc2": {
      "zh": "但是设定故事性强能对上我电波的话我完全可以尝试底价接❤️",
      "ja": "でも、設定やストーリー性がしっかりしていて私の波長に合うなら、最低価格で挑戦してみるのも大歓迎です❤️",
      "en": "That said, if the setting and story are strong and it really clicks with me, I'm totally up for giving it a shot at the base price ❤️"
    },
    "bio": {
      "zh": "18↑一般通过十八线低精力画手兼自宅警备员。此网站为个人网站，资源分享/个人博客/委托价目都会放在这里。祝游玩愉快☆",
      "ja": "18歳以上／低浮上の絵描き兼自宅警備員。当サイトは個人サイトです。リソース配布／個人ブログ／依頼料金などはこちらにまとめています。どうぞお楽しみください☆",
      "en": "18+ / Low-activity artist & self-appointed stay-at-home guard.This is my personal website. Resource sharing, my personal blog, and commission pricing are all posted here.Enjoy your visit☆"
    }
  },
  "commission": {
    "status": "open",
    "cards": [
      {
        "shots": [
          "uploads/20270101-mhs-halfbody-01.png",
          "uploads/20270101-mhs-halfbody-02.jpg",
          "picture/插画34-RE.png",
          "uploads/20270101-mhs-halfbody-04.png"
        ]
      },
      {
        "shots": [
          "uploads/20261018-67-2bed88.jpg",
          "uploads/20270101-mhs-bust-02.png"
        ]
      },
      {
        "shots": [
          "uploads/20270101-mhs-doodle-01.jpg",
          "uploads/20270101-mhs-doodle-02.jpg",
          "uploads/20270101-mhs-doodle-03.png",
          "uploads/20270101-mhs-doodle-04.png"
        ]
      },
      {
        "shots": [
          "uploads/20270101-mhs-special-01.png",
          "picture/插画31.png"
        ]
      }
    ]
  },
  "resources": {
    "items": [
      {
        "icon": "assets/winxp/icon.png",
        "name": {
          "zh": "芙兰朵露 v1.1.0",
          "ja": "フランドール v1.1.0",
          "en": "Flandre v1.1.0"
        },
        "size": {
          "zh": "持续更新，详见GitHub",
          "ja": "継続更新中。詳細はGitHubまで。",
          "en": "Continuously updated. See GitHub for details."
        },
        "href": "https://github.com/cupcakeqaq-cloud/flandre-desktop-pet"
      },
      {
        "icon": "assets/winxp/windowsIcons/846(32x32).png",
        "name": {
          "zh": "PostPet21-2.1",
          "ja": "PostPet21-2.1-CN",
          "en": "PostPet21-2.1-CN"
        },
        "size": {
          "zh": "约 9.98 MB · zip",
          "ja": "約9.98MB · zip",
          "en": "~9.98MB · zip"
        },
        "href": "uploads/20261018-PostPet21-2.1-610055.zip"
      }
    ]
  }
};
