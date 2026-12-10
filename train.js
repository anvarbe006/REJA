console.log("=================================MIT_D_TASK=================================")
console.log("======================================[GURUX BILAN ISHLANDI] bu misolda gurux oz bilmi bilan ishlangan variant uch valueni ajratib yozishda qiynaldik moxiyatini tushunguncha shunday ishadik =================================")
// const moment = require('moment')

// class shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non

// 		this.gosht = gosht

// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		return `Hozir ${vaqt} da ${this.non} ta non, ${this.gosht} kg gosht va ${this.sut} l sut mavjud`
// 	}

// 	qabul(non, gosht, sut) {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		this.non += non

// 		this.gosht += gosht

// 		this.sut += sut

// 		console.log(
// 			`Mahsulotlar qabul qilindi, dokonda ${this.non} ta non, ${this.gosht} kg gosht ${this.sut} l sut bor, qabul vaqrti:${vaqt},`,
// 		)
// 	}

// 	sotish(non, gosht, sut) {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		if ((this.non > non, this.gosht > gosht, this.sut > sut)) {
// 			this.non -= non

// 			this.gosht -= gosht

// 			this.sut -= sut

// 			console.log(
// 				`Dokondandan ${non} non , ${gosht} kg gosht , ${sut} l sut sotildi va qoldiq ${this.non}non ${this.gosht} kg gosht ${this.sut} l sut ,`,
// 			)
// 		} else {
// 			console.log(`sizning balansingiz yetarli emas: ${this.non} ta `)
// 		}
// 	}
// }

// const shop1 = new shop(4, 3, 5)

// shop1.sotish(2, 2, 2)

console.log("======================================bu aidan yordam olib valuelarni yakkalantitib alohida qilb bajarishda mohiyatini tushunishda yordam olgan varyanti [GURUX BILAN ISHLANDI] =================================")

const moment = require('moment')

class shop {
	constructor(non, gosht, sut) {
		this.non = non
		this.gosht = gosht
		this.sut = sut
	}

	qoldiq() {
		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
		const natija = `Hozir ${vaqt} da ${this.non} ta non,  ${this.gosht} kg gosht va  ${this.sut} l sut mavjud`
		return natija
	}

	qabul(mahsulot, soni) {
		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
		if (mahsulot === 'non') {
			this.non += soni
			console.log(`Hozir ${vaqt} da ${soni}ta non qabul qilindi!`)
		} else if (mahsulot === 'gosht') {
			this.gosht += soni
			console.log(`Hozir ${vaqt} da ${soni}kg gosht qabul qilindi!`)
		} else if (mahsulot === 'sut') {
			this.sut += soni
			console.log(`Hozir ${vaqt} da ${soni}l sut qabul qilindi!`)
		} else {
			console.log(`Hozir ${vaqt} da bunday mahsulot qabul qilinmaydi!`)
		}
	}

	sotish(mahsulot, soni) {
		const vaqt = moment().format('HH:mm')

		if (mahsulot === 'non') {
			if (this.non >= soni) {
				this.non -= soni
				console.log(`Hozir ${vaqt} da ${soni}ta non sotildi!`)
			} else {
				console.log(
					`Hozir ${vaqt} da dokonda yetarli non yo'q (bori: ${this.non}ta)`,
				)
			}
		} else if (mahsulot === 'gosht') {
			if (this.gosht >= soni) {
				this.gosht -= soni
				console.log(`Hozir ${vaqt} da ${soni}kg gosht sotildi!`)
			} else {
				console.log(
					`Hozir ${vaqt} da dokonda yetarli gosht yo'q (bori: ${this.gosht}kg)`,
				)
			}
		} else if (mahsulot === 'sut') {
			if (this.sut >= soni) {
				this.sut -= soni
				console.log(`Hozir ${vaqt} da ${soni}l sut sotildi!`)
			} else {
				console.log(
					`Hozir ${vaqt} da dokonda yetarli sut yo'q (bori: ${this.sut}l)`,
				)
			}
		} else {
			console.log(`Hozir ${vaqt} da bunday mahsulot mavjud emas!`)
		}
	}
}

const shop1 = new shop(4, 5, 2) 
shop1.qoldiq() 
shop1.sotish('non', 3) 
shop1.qabul('sut', 4) 
shop1.qoldiq()


