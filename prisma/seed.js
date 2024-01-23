const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
	const Program1 = await prisma.program.upsert({
		where: { progId: 1 },
		update: {
			name: "MYP 1-3",
		},
		create: {
            progId : 1,
			name: "MYP 1-3",
		},
	});

	const Program2 = await prisma.program.upsert({
		where: { progId: 2 },
		update: {
			name: "MYP 4-5",
		},
		create: {
            progId: 2,
			name: "MYP 4-5",
		},
	});

	//   const Program3 = await prisma.program.upsert({
	//     where: { prodId: 3 },
	//     update: {},
	//     create: {
	//       name: "DP"
	//     },
	//   })

	const Type1 = await prisma.type.upsert({
		where: { typeId: 1 },
		update: {
			name: "TS/WS",
			progId: 1,
		},
		create: {
            typeId: 1,
			name: "TS/WS",
			progId: 1,
		},
	});

	const Type2 = await prisma.type.upsert({
		where: { typeId: 2 },
		update: {
			name: "FA",
			progId: 1,
		},
		create: {
            typeId: 2,
			name: "FA",
			progId: 1,
		},
	});

	const Type3 = await prisma.type.upsert({
		where: { typeId: 3 },
		update: {
			name: "SA",
			progId: 1,
		},
		create: {
            typeId: 3,
			name: "SA",
			progId: 1,
		},
	});

	const Type4 = await prisma.type.upsert({
		where: { typeId: 4 },
		update: {
			name: "Group Work",
			progId: 1,
		},
		create: {
            typeId: 4,
			name: "Group Work",
			progId: 1,
		},
	});

	const Type5 = await prisma.type.upsert({
		where: { typeId: 5 },
		update: {
			name: "Revision",
			progId: 1,
		},
		create: {
            typeId: 5,
			name: "Revision",
			progId: 1,
		},
	});

	const Type6 = await prisma.type.upsert({
		where: { typeId: 6 },
		update: {
			name: "Other",
			progId: 1,
		},
		create: {
            typeId: 6,
			name: "Other",
			progId: 1,
		},
	});

	const Type7 = await prisma.type.upsert({
		where: { typeId: 7 },
		update: {
			name: "TS/WS",
			progId: 2,
		},
		create: {
            typeId: 7,
			name: "TS/WS",
			progId: 2,
		},
	});

	const Type8 = await prisma.type.upsert({
		where: { typeId: 8 },
		update: {
			name: "FA",
			progId: 2,
		},
		create: {
            typeId: 8,
			name: "FA",
			progId: 2,
		},
	});

	const Type9 = await prisma.type.upsert({
		where: { typeId: 9 },
		update: {
			name: "SA",
			progId: 2,
		},
		create: {
            typeId: 9,
			name: "SA",
			progId: 2,
		},
	});

	const Type10 = await prisma.type.upsert({
		where: { typeId: 10 },
		update: {
			name: "Group Work",
			progId: 2,
		},
		create: {
            typeId: 10,
			name: "Group Work",
			progId: 2,
		},
	});

	const Type11 = await prisma.type.upsert({
		where: { typeId: 11 },
		update: {
			name: "Revision",
			progId: 2,
		},
		create: {
            typeId: 11,
			name: "Revision",
			progId: 2,
		},
	});

	const Type12 = await prisma.type.upsert({
		where: { typeId: 12 },
		update: {
			name: "EOSA",
			progId: 2,
		},
		create: {
            typeId: 12,
			name: "EOSA",
			progId: 2,
		},
	});

	const Type13 = await prisma.type.upsert({
		where: { typeId: 13 },
		update: {
			name: "EOYA",
			progId: 2,
		},
		create: {
            typeId: 13,
			name: "EOYA",
			progId: 2,
		},
	});

	const Type14 = await prisma.type.upsert({
		where: { typeId: 14 },
		update: {
			name: "Other",
			progId: 2,
		},
		create: {
            typeId: 14,
			name: "Other",
			progId: 2,
		},
	});

	const Subject1 = await prisma.subject.upsert({
		where: { subId: 1 },
		update: {
			name: "Science",
		},
		create: {
            subId: 1,
			name: "Science",
		},
	});

	const Subject2 = await prisma.subject.upsert({
		where: { subId: 2 },
		update: {
			name: "Math",
		},
		create: {
            subId: 2,
			name: "Math",
		},
	});

	const Subject3 = await prisma.subject.upsert({
		where: { subId: 3 },
		update: {
			name: "I&S",
		},
		create: {
            subId: 3,
			name: "I&S",
		},
	});

	const Subject4 = await prisma.subject.upsert({
		where: { subId: 4 },
		update: {
			name: "IDU",
		},
		create: {
            subId: 4,
			name: "IDU",
		},
	});

	const Subject5 = await prisma.subject.upsert({
		where: { subId: 5 },
		update: {
			name: "Language Acquisition",
		},
		create: {
            subId: 5,
			name: "Language Acquisition",
		},
	});

	const Subject6 = await prisma.subject.upsert({
		where: { subId: 6 },
		update: {
			name: "Performaning Arts",
		},
		create: {
            subId: 6,
			name: "Performaning Arts",
		},
	});

	const Subject7 = await prisma.subject.upsert({
		where: { subId: 7 },
		update: {
			name: "Visual Arts",
		},
		create: {
            subId: 7,
			name: "Visual Arts",
		},
	});

	const Subject8 = await prisma.subject.upsert({
		where: { subId: 8 },
		update: {
			name: "Physics",
		},
		create: {
            subId: 8,
			name: "Physics",
		},
	});

	const Subject9 = await prisma.subject.upsert({
		where: { subId: 9 },
		update: {
			name: "Chemistry",
		},
		create: {
            subId: 9,
			name: "Chemistry",
		},
	});

	const Subject10 = await prisma.subject.upsert({
		where: { subId: 10 },
		update: {
			name: "Bio",
		},
		create: {
            subId: 10,
			name: "Bio",
		},
	});

	const Subject11 = await prisma.subject.upsert({
		where: { subId: 11 },
		update: {
			name: "Math",
		},
		create: {
            subId: 11,
			name: "Math",
		},
	});

	const Subject12 = await prisma.subject.upsert({
		where: { subId: 12 },
		update: {
			name: "L&L",
		},
		create: {
            subId: 12,
			name: "L&L",
		},
	});

	const Subject13 = await prisma.subject.upsert({
		where: { subId: 13 },
		update: {
			name: "IDU",
		},
		create: {
            subId: 13,
			name: "IDU",
		},
	});
	const Subject14 = await prisma.subject.upsert({
		where: { subId: 14 },
		update: {
			name: "Language Acquisition",
		},
		create: {
            subId: 14,
			name: "Language Acquisition",
		},
	});

	const Subject15 = await prisma.subject.upsert({
		where: { subId: 15 },
		update: {
			name: "Integrated Humanities",
		},
		create: {
            subId: 15,
			name: "Integrated Humanities",
		},
	});

	const Subject16 = await prisma.subject.upsert({
		where: { subId: 16 },
		update: {
			name: "Portfolio",
		},
		create: {
            subId: 16,
			name: "Portfolio",
		},
	});

	const Subject17 = await prisma.subject.upsert({
		where: { subId: 17 },
		update: {
			name: "Personal Project",
		},
		create: {
            subId: 17,
			name: "Personal Project",
		},
	});

	const Priority1 = await prisma.priority.upsert({
		where: { priorityId: 1 },
		update: {
			name: "High",
			color: "#ff5655",
            bgcolor: "#ffeffc",
		},
		create: {
            priorityId: 1,
			name: "High",
			color: "#ff5655",
            bgcolor: "#ffeffc",
		},
	});

	const Priority2 = await prisma.priority.upsert({
		where: { priorityId: 2 },
		update: {
			name: "Medium",
			color: "#ffbb55",
            bgcolor: "#fff1ef",
		},
		create: {
            priorityId: 2,
			name: "Medium",
			color: "#ffbb55",
            bgcolor: "#fff1ef",
		},
	});

	const Priority3 = await prisma.priority.upsert({
		where: { priorityId: 3 },
		update: {
			name: "Low",
			color: "#32bd50",
            bgcolor: "#eff9ff",
		},
		create: {
            priorityId: 3,
			name: "Low",
			color: "#32bd50",
            bgcolor: "#eff9ff",
		},
	});

    const status1 = await prisma.status.upsert({
		where: { statusId: 1 },
		update: {
			name: "Not Started",
			color: "#ff5655",
		},
		create:  {
            statusId: 1,
			name: "Not Started",
			color: "#ff5655",
		},
	});

    const status2 = await prisma.status.upsert({
		where: { statusId: 2 },
		update: {
			name: "In Progress",
			color: "#ff932f",
		},
		create:  {
            statusId: 2,
			name: "In Progress",
			color: "#ff932f",
		},
	});

    const status3 = await prisma.status.upsert({
		where: { statusId: 3 },
		update: {
			name: "Complete",
			color: "#32bd50",
		},
		create:  {
            statusId: 3,
			name: "Complete",
			color: "#32bd50",
		},
	});

    // Subject Program Relation 1-7 subId are MSP 1-3. 8-17 are MSP 4-5

    // const sub_prog_join = await prisma.subject_program_join.createMany({
    //     data: [
    //         { progId : 1, subId: 1 },
    //         { progId : 1, subId: 2 },
    //         { progId : 1, subId: 3 },
    //         { progId : 1, subId: 4 },
    //         { progId : 1, subId: 5 },
    //         { progId : 1, subId: 6 },
    //         { progId : 1, subId: 7 },
    //         { progId : 2, subId: 8 },
    //         { progId : 2, subId: 9 },
    //         { progId : 2, subId: 10 },
    //         { progId : 2, subId: 11 },
    //         { progId : 2, subId: 12 },
    //         { progId : 2, subId: 13 },
    //         { progId : 2, subId: 14 },
    //         { progId : 2, subId: 15 },
    //         { progId : 2, subId: 16 },
    //         { progId : 2, subId: 17 }

    //     ]
    // })
}
main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect();
		process.exit(1);
	});
