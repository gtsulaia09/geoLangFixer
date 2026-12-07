<div align="center">

<img src="favico.png" width="80" height="80" alt="geoLangFixer icon" />

# geoLangFixer · ქართული

**Typed Georgian on an English keyboard layout? Paste the gibberish in and get the real Georgian back.**

`gamarjoba` → `გამარჯობა`

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black)
![No backend](https://img.shields.io/badge/runs%20in%20the%20browser-no%20server-22c55e)

</div>

---

## 💡 The problem

You start typing in Georgian, but the keyboard is still on English. Out comes `Tbilisi` instead of `თბილისი`, or a whole paragraph of Latin letters. geoLangFixer turns that text back into Georgian script using the standard Georgian keyboard layout, so you don't have to retype it.

## ✨ Features

- **Instant conversion** of text you paste or type
- **Whole files:** upload `.txt`, `.pdf` or `.docx` and get the converted text
- **Download the result** as a new file
- **Layout-aware:** uppercase keys map to the Georgian letters they produce (`T` → `თ`, `S` → `შ`, `C` → `ჩ`, `W` → `ჭ`, `R` → `ღ`, `Z` → `ძ`)
- **Private:** everything runs in your browser; nothing is uploaded

## 🔤 Key map

| Latin | a | b | g | d | e | v | z | T | i | k | l | m | n | o | p |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Georgian** | ა | ბ | გ | დ | ე | ვ | ზ | თ | ი | კ | ლ | მ | ნ | ო | პ |

| Latin | r | s | t | u | f | q | R | y | S | C | c | Z | w | W | x | j | h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Georgian** | რ | ს | ტ | უ | ფ | ქ | ღ | ყ | შ | ჩ | ც | ძ | წ | ჭ | ხ | ჯ | ჰ |

Characters without a Georgian equivalent (digits, punctuation, spaces) are kept as they are.

## 🚀 Run it

No build step and nothing to install. Clone the repository, then open `index.html` in any browser:

```bash
git clone https://github.com/gtsulaia09/geoLangFixer.git
cd geoLangFixer
```

PDF and Word support load [PDF.js](https://mozilla.github.io/pdf.js/), [Mammoth](https://github.com/mwilson/mammoth.js) and [docx](https://docx.js.org/) from a CDN, so file conversion needs an internet connection.

## 🗂 Files

```text
geoLangFixer/
├── index.html   Page layout
├── style.css    Styles and animated background
├── script.js    Key map, conversion and file handling
└── favico.png   Icon
```

<div align="center">
<br/>
<sub>Made in Georgia 🇬🇪</sub>
</div>
