import Command from "../Command.js";

export const id = "lbp";

/** @type {NodeJS.Dict<Command>} */
export const commands = {
	lbpLenny: {
		aliases: [ "lenny" ],
		description: "Responds with ( ͡° ͜ʖ ͡°)",
		guildDependent: false,
		onUse: function lbpLenny(onError, message) {
			message.channel.send("( ͡° ͜ʖ ͡°)");
		},
	},
	lbpNewRunner: {
		aliases: [ "newrunner", "nr" ],
		description: "Combines 2 LBP speedrunner names",
		onUse: function lbpNewRunner(onError, message) {
			const index1 = Math.floor(Math.random() * randomRunners.length);
			let index2 = Math.floor(Math.random() * (randomRunners.length - 1));
			index2 += +(index1 <= index2);
			message.inlineReply(`${randomRunners[index1][0]}${randomRunners[index2][1]}`);
		},
	},
};

const randomRunners = [
	["kadi", "wa"],
	["p-p", "-j"],
	["Rbd", "Jellyfish"],
	["Liam", "12221"],
	["Bob", "Wilson2007"],
	["Wiigo", "cadee"],
	["Slen", "ds"],
	["Krosso", "TV"],
	["fin", "raptor"],
	["Loud", "Orange"],
	["Darkened", "_Duck"],
	["bross", "entia"],
	["Fire", "Thieff"],
	["Sean", "Vertigo"],
	["Abstract", "Sadd"],
	["Glit", "cher"],
	["qh", "vg"],
	["Retro", "gamer1246"],
	["Ted", "der"],
	["xsHI", "MEsx"],
	["Lombax", "_Pieboy"],
	["Sam", "pai"],
	["flying", "_ragey"],
	["fri", "tt_"],
	["Ricky", "Pipe"],
	["yes", "oops"],
	["E", "man1530"],
	["Lenny", "verse"],
	["Kylo", "metra"],
	["legit", "knight39"],
	["Mr.", " zebra"],
	["ture", "cross"],
	["k", "zix4_"],
	["Cookiest", "Monster"],
	["Wobb", "ulz"],
	["TheAlpha", "Moose"],
	["Hoon", "Goons"],
	["Over", " The Horizon"],
	["tas", "ryse"],
	["Tai", "therZ"],
	["Th3", "Re4l"],
	["Chris", " the Gamer"],
	["in", "alone"],
	["night", "carries"],
	["Motor", "jam"],
	["Toast", "brot"],
	["Cave", "Spider"],
	["Lewwy", "Lemons"],
	["Pola", "ra"],
	["Mikal", " Ikal"],
	["boo", "ker"],
	["Hyper", "fied"],
	["sce", "pixel"],
	["X", "sedim"],
	["qh", "vg"],
	["ads", "ffff"],
	["linh", "_of_astoria"],
	["potato", "boii_"],
	["Cookie", "D"],
	["This", "Disco"],
	["Gustavo", "Fling"],
	["TheNerd", "NextDoor"],
	["Em", "mex"],
	["Fe", "Tetra"],
	["Purple", "e"],
	["time", "bandit74"],
	["crazy", "_y0"],
	["azi", "Bleh"],
	["LittleBig", "Pros"],
];
