export type LayoutLang = 
{
	title: string,
	lang: string,

	header: {
		nav: {
			about: string,
			food: string,
			wine: string,
			locations: string,
			contact: string
		}
	},

	hero: {
		title: string,
		desc: string
	},

	about: {
		title: string,
		desc: string
	},

	menu: {
		title: string,

		antipasti: {
			title: string,

			entries: {
				title: string,
				tags: string[],
				image: string,
				desc: string
			}[]
		},
		pasta: {
			title: string,

			entries: {
				title: string,
				tags: string[],
				image: string,
				desc: string
			}[]
		},
		pizza: {
			title: string,

			entries: {
				title: string,
				tags: string[],
				image: string,
				desc: string
			}[]
		}
	},

	wine: {
		title: string,
		national: {
			title: string,

			entries: {
				title: string,
				tags: string[],
				image: string,
				desc: string
			}[]

		},
		international: {
			title: string,

			entries: {
				title: string,
				tags: string[],
				image: string,
				desc: string
			}[]
		}
	},

	locations: {
		title: string,

		entries: {
			title: string,
			image: string,
			location: string,
			email: string,
			phone: string
		}[]
	},

	contact: {
		title: string,

		links: {
			title: string,
			desc: string,
			email: string,
			phone: string
		}[]
	}
}