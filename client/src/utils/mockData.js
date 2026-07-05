export const generateDemoData = () => {
  const user = {
    _id: 'user_1',
    email: 'demo@tanya.app',
    firstName: 'Demo',
    lastName: 'User',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?u=demo@tanya.app',
    isActive: true
  };

  const dashboard = {
    mrr: 12500,
    arr: 150000,
    totalCustomers: 42,
    activeSubscriptions: 38,
    pipelineValue: 45000,
    pipelineDeals: 12,
    churnRate: 2.5,
    wonThisMonth: 8500,
    wonDealsCount: 3,
    totalRevenue: 125400,
    overdueInvoices: 2,
    overdueAmount: 1500,
    activeDeals: 45,
    conversionRate: 68,
    recentActivities: []
  };

  const revenue = [
    { _id: { year: 2023, month: 1 }, total: 4000, count: 5 },
    { _id: { year: 2023, month: 2 }, total: 3000, count: 4 },
    { _id: { year: 2023, month: 3 }, total: 2000, count: 3 },
    { _id: { year: 2023, month: 4 }, total: 2780, count: 4 },
    { _id: { year: 2023, month: 5 }, total: 1890, count: 2 },
    { _id: { year: 2023, month: 6 }, total: 2390, count: 3 },
    { _id: { year: 2023, month: 7 }, total: 3490, count: 5 },
  ];

  const pipeline = [
    { _id: 'lead', totalValue: 40000, count: 12 },
    { _id: 'qualified', totalValue: 30000, count: 8 },
    { _id: 'proposal', totalValue: 20000, count: 5 },
    { _id: 'negotiation', totalValue: 10000, count: 2 }
  ];

  const plans = [
    {
        "_id": "p1",
        "name": "Starter",
        "price": 29,
        "interval": "monthly",
        "isActive": true,
        "features": [
            "Up to 5 users",
            "Basic support"
        ]
    },
    {
        "_id": "p2",
        "name": "Pro",
        "price": 99,
        "interval": "monthly",
        "isActive": true,
        "features": [
            "Unlimited users",
            "Priority support",
            "Advanced analytics"
        ]
    },
    {
        "_id": "p3",
        "name": "Enterprise",
        "price": 299,
        "interval": "monthly",
        "isActive": true,
        "features": [
            "Custom limits",
            "24/7 support",
            "Dedicated CSM"
        ]
    },
    {
        "_id": "p4",
        "name": "Starter (Annual)",
        "price": 290,
        "interval": "annual",
        "isActive": true,
        "features": [
            "Up to 5 users",
            "Basic support",
            "2 months free"
        ]
    },
    {
        "_id": "p5",
        "name": "Pro (Annual)",
        "price": 990,
        "interval": "annual",
        "isActive": true,
        "features": [
            "Unlimited users",
            "Priority support",
            "Advanced analytics",
            "2 months free"
        ]
    },
    {
        "_id": "p6",
        "name": "Enterprise (Annual)",
        "price": 2990,
        "interval": "annual",
        "isActive": true,
        "features": [
            "Custom limits",
            "24/7 support",
            "Dedicated CSM",
            "2 months free"
        ]
    }
];
  const contacts = [
    {
        "_id": "c1",
        "firstName": "John",
        "lastName": "Smith",
        "email": "john.smith@example.com",
        "companyName": "Acme Corp",
        "type": "lead",
        "phone": "555-3718"
    },
    {
        "_id": "c2",
        "firstName": "Jane",
        "lastName": "Johnson",
        "email": "jane.johnson@example.com",
        "companyName": "Globex",
        "type": "prospect",
        "phone": "555-3533"
    },
    {
        "_id": "c3",
        "firstName": "Michael",
        "lastName": "Williams",
        "email": "michael.williams@example.com",
        "companyName": "Initech",
        "type": "customer",
        "phone": "555-9453"
    },
    {
        "_id": "c4",
        "firstName": "Emily",
        "lastName": "Brown",
        "email": "emily.brown@example.com",
        "companyName": "Soylent",
        "type": "churned",
        "phone": "555-4781"
    },
    {
        "_id": "c5",
        "firstName": "David",
        "lastName": "Jones",
        "email": "david.jones@example.com",
        "companyName": "InGen",
        "type": "lead",
        "phone": "555-3074"
    },
    {
        "_id": "c6",
        "firstName": "Sarah",
        "lastName": "Garcia",
        "email": "sarah.garcia@example.com",
        "companyName": "Umbrella",
        "type": "prospect",
        "phone": "555-4202"
    },
    {
        "_id": "c7",
        "firstName": "James",
        "lastName": "Miller",
        "email": "james.miller@example.com",
        "companyName": "Stark Ind",
        "type": "customer",
        "phone": "555-8725"
    },
    {
        "_id": "c8",
        "firstName": "Jessica",
        "lastName": "Davis",
        "email": "jessica.davis@example.com",
        "companyName": "Wayne Ent",
        "type": "churned",
        "phone": "555-2240"
    },
    {
        "_id": "c9",
        "firstName": "Robert",
        "lastName": "Rodriguez",
        "email": "robert.rodriguez@example.com",
        "companyName": "Cyberdyne",
        "type": "lead",
        "phone": "555-2370"
    },
    {
        "_id": "c10",
        "firstName": "Lisa",
        "lastName": "Martinez",
        "email": "lisa.martinez@example.com",
        "companyName": "Massive Dynamic",
        "type": "prospect",
        "phone": "555-8111"
    },
    {
        "_id": "c11",
        "firstName": "William",
        "lastName": "Hernandez",
        "email": "william.hernandez@example.com",
        "companyName": "Oscorp",
        "type": "customer",
        "phone": "555-9564"
    },
    {
        "_id": "c12",
        "firstName": "Karen",
        "lastName": "Lopez",
        "email": "karen.lopez@example.com",
        "companyName": "Gekko",
        "type": "churned",
        "phone": "555-8993"
    },
    {
        "_id": "c13",
        "firstName": "Richard",
        "lastName": "Gonzalez",
        "email": "richard.gonzalez@example.com",
        "companyName": "Tyrell",
        "type": "lead",
        "phone": "555-9589"
    },
    {
        "_id": "c14",
        "firstName": "Nancy",
        "lastName": "Wilson",
        "email": "nancy.wilson@example.com",
        "companyName": "Weyland",
        "type": "prospect",
        "phone": "555-7812"
    },
    {
        "_id": "c15",
        "firstName": "Joseph",
        "lastName": "Anderson",
        "email": "joseph.anderson@example.com",
        "companyName": "LexCorp",
        "type": "customer",
        "phone": "555-8287"
    },
    {
        "_id": "c16",
        "firstName": "Betty",
        "lastName": "Thomas",
        "email": "betty.thomas@example.com",
        "companyName": "Hooli",
        "type": "churned",
        "phone": "555-4952"
    },
    {
        "_id": "c17",
        "firstName": "Thomas",
        "lastName": "Taylor",
        "email": "thomas.taylor@example.com",
        "companyName": "Pied Piper",
        "type": "lead",
        "phone": "555-3256"
    },
    {
        "_id": "c18",
        "firstName": "Margaret",
        "lastName": "Moore",
        "email": "margaret.moore@example.com",
        "companyName": "Aviato",
        "type": "prospect",
        "phone": "555-8740"
    },
    {
        "_id": "c19",
        "firstName": "Charles",
        "lastName": "Jackson",
        "email": "charles.jackson@example.com",
        "companyName": "Dunder Mifflin",
        "type": "customer",
        "phone": "555-6922"
    },
    {
        "_id": "c20",
        "firstName": "Sandra",
        "lastName": "Martin",
        "email": "sandra.martin@example.com",
        "companyName": "Wernham Hogg",
        "type": "churned",
        "phone": "555-7008"
    },
    {
        "_id": "c21",
        "firstName": "Christopher",
        "lastName": "Lee",
        "email": "christopher.lee@example.com",
        "companyName": "MomCorp",
        "type": "lead",
        "phone": "555-9788"
    },
    {
        "_id": "c22",
        "firstName": "Ashley",
        "lastName": "Perez",
        "email": "ashley.perez@example.com",
        "companyName": "Krusty Krab",
        "type": "prospect",
        "phone": "555-8830"
    },
    {
        "_id": "c23",
        "firstName": "Daniel",
        "lastName": "Thompson",
        "email": "daniel.thompson@example.com",
        "companyName": "Los Pollos",
        "type": "customer",
        "phone": "555-7679"
    },
    {
        "_id": "c24",
        "firstName": "Kimberly",
        "lastName": "White",
        "email": "kimberly.white@example.com",
        "companyName": "Vandelay",
        "type": "churned",
        "phone": "555-6880"
    },
    {
        "_id": "c25",
        "firstName": "Matthew",
        "lastName": "Harris",
        "email": "matthew.harris@example.com",
        "companyName": "Bluth Co",
        "type": "lead",
        "phone": "555-9790"
    },
    {
        "_id": "c26",
        "firstName": "Donna",
        "lastName": "Sanchez",
        "email": "donna.sanchez@example.com",
        "companyName": "Strickland",
        "type": "prospect",
        "phone": "555-7368"
    },
    {
        "_id": "c27",
        "firstName": "Anthony",
        "lastName": "Clark",
        "email": "anthony.clark@example.com",
        "companyName": "MacMillan",
        "type": "customer",
        "phone": "555-5104"
    },
    {
        "_id": "c28",
        "firstName": "Carol",
        "lastName": "Ramirez",
        "email": "carol.ramirez@example.com",
        "companyName": "Prestige",
        "type": "churned",
        "phone": "555-2177"
    },
    {
        "_id": "c29",
        "firstName": "Mark",
        "lastName": "Lewis",
        "email": "mark.lewis@example.com",
        "companyName": "Nakatomi",
        "type": "lead",
        "phone": "555-4365"
    },
    {
        "_id": "c30",
        "firstName": "Michelle",
        "lastName": "Robinson",
        "email": "michelle.robinson@example.com",
        "companyName": "Omni",
        "type": "prospect",
        "phone": "555-8654"
    },
    {
        "_id": "c31",
        "firstName": "John",
        "lastName": "Smith",
        "email": "john.smith@example.com",
        "companyName": "Acme Corp",
        "type": "customer",
        "phone": "555-9409"
    },
    {
        "_id": "c32",
        "firstName": "Jane",
        "lastName": "Johnson",
        "email": "jane.johnson@example.com",
        "companyName": "Globex",
        "type": "churned",
        "phone": "555-4155"
    },
    {
        "_id": "c33",
        "firstName": "Michael",
        "lastName": "Williams",
        "email": "michael.williams@example.com",
        "companyName": "Initech",
        "type": "lead",
        "phone": "555-6251"
    },
    {
        "_id": "c34",
        "firstName": "Emily",
        "lastName": "Brown",
        "email": "emily.brown@example.com",
        "companyName": "Soylent",
        "type": "prospect",
        "phone": "555-7072"
    },
    {
        "_id": "c35",
        "firstName": "David",
        "lastName": "Jones",
        "email": "david.jones@example.com",
        "companyName": "InGen",
        "type": "customer",
        "phone": "555-1923"
    }
];
  const deals = [
    {
        "_id": "d1",
        "title": "Acme Corp License",
        "value": 17897,
        "stage": "lead",
        "contact": {
            "_id": "c1",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "lead",
            "phone": "555-3718"
        },
        "expectedCloseDate": "2026-07-24T15:19:25.064Z"
    },
    {
        "_id": "d2",
        "title": "Globex License",
        "value": 1481,
        "stage": "qualified",
        "contact": {
            "_id": "c2",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "prospect",
            "phone": "555-3533"
        },
        "expectedCloseDate": "2026-07-20T22:14:36.714Z"
    },
    {
        "_id": "d3",
        "title": "Initech License",
        "value": 18280,
        "stage": "proposal",
        "contact": {
            "_id": "c3",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "customer",
            "phone": "555-9453"
        },
        "expectedCloseDate": "2026-07-08T00:27:04.224Z"
    },
    {
        "_id": "d4",
        "title": "Soylent License",
        "value": 12970,
        "stage": "negotiation",
        "contact": {
            "_id": "c4",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "churned",
            "phone": "555-4781"
        },
        "expectedCloseDate": "2026-07-17T13:36:43.156Z"
    },
    {
        "_id": "d5",
        "title": "InGen License",
        "value": 13756,
        "stage": "closed_won",
        "contact": {
            "_id": "c5",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "lead",
            "phone": "555-3074"
        },
        "expectedCloseDate": "2026-07-09T23:30:22.915Z"
    },
    {
        "_id": "d6",
        "title": "Umbrella License",
        "value": 1457,
        "stage": "closed_lost",
        "contact": {
            "_id": "c6",
            "firstName": "Sarah",
            "lastName": "Garcia",
            "email": "sarah.garcia@example.com",
            "companyName": "Umbrella",
            "type": "prospect",
            "phone": "555-4202"
        },
        "expectedCloseDate": "2026-07-09T13:35:11.022Z"
    },
    {
        "_id": "d7",
        "title": "Stark Ind License",
        "value": 12613,
        "stage": "lead",
        "contact": {
            "_id": "c7",
            "firstName": "James",
            "lastName": "Miller",
            "email": "james.miller@example.com",
            "companyName": "Stark Ind",
            "type": "customer",
            "phone": "555-8725"
        },
        "expectedCloseDate": "2026-07-15T18:33:56.346Z"
    },
    {
        "_id": "d8",
        "title": "Wayne Ent License",
        "value": 20752,
        "stage": "qualified",
        "contact": {
            "_id": "c8",
            "firstName": "Jessica",
            "lastName": "Davis",
            "email": "jessica.davis@example.com",
            "companyName": "Wayne Ent",
            "type": "churned",
            "phone": "555-2240"
        },
        "expectedCloseDate": "2026-07-20T11:47:26.689Z"
    },
    {
        "_id": "d9",
        "title": "Cyberdyne License",
        "value": 2991,
        "stage": "proposal",
        "contact": {
            "_id": "c9",
            "firstName": "Robert",
            "lastName": "Rodriguez",
            "email": "robert.rodriguez@example.com",
            "companyName": "Cyberdyne",
            "type": "lead",
            "phone": "555-2370"
        },
        "expectedCloseDate": "2026-07-13T02:53:39.800Z"
    },
    {
        "_id": "d10",
        "title": "Massive Dynamic License",
        "value": 20400,
        "stage": "negotiation",
        "contact": {
            "_id": "c10",
            "firstName": "Lisa",
            "lastName": "Martinez",
            "email": "lisa.martinez@example.com",
            "companyName": "Massive Dynamic",
            "type": "prospect",
            "phone": "555-8111"
        },
        "expectedCloseDate": "2026-07-14T18:01:59.531Z"
    },
    {
        "_id": "d11",
        "title": "Oscorp License",
        "value": 7361,
        "stage": "closed_won",
        "contact": {
            "_id": "c11",
            "firstName": "William",
            "lastName": "Hernandez",
            "email": "william.hernandez@example.com",
            "companyName": "Oscorp",
            "type": "customer",
            "phone": "555-9564"
        },
        "expectedCloseDate": "2026-07-25T22:35:16.769Z"
    },
    {
        "_id": "d12",
        "title": "Gekko License",
        "value": 3285,
        "stage": "closed_lost",
        "contact": {
            "_id": "c12",
            "firstName": "Karen",
            "lastName": "Lopez",
            "email": "karen.lopez@example.com",
            "companyName": "Gekko",
            "type": "churned",
            "phone": "555-8993"
        },
        "expectedCloseDate": "2026-07-16T08:29:51.667Z"
    },
    {
        "_id": "d13",
        "title": "Tyrell License",
        "value": 12764,
        "stage": "lead",
        "contact": {
            "_id": "c13",
            "firstName": "Richard",
            "lastName": "Gonzalez",
            "email": "richard.gonzalez@example.com",
            "companyName": "Tyrell",
            "type": "lead",
            "phone": "555-9589"
        },
        "expectedCloseDate": "2026-07-20T12:48:18.462Z"
    },
    {
        "_id": "d14",
        "title": "Weyland License",
        "value": 3094,
        "stage": "qualified",
        "contact": {
            "_id": "c14",
            "firstName": "Nancy",
            "lastName": "Wilson",
            "email": "nancy.wilson@example.com",
            "companyName": "Weyland",
            "type": "prospect",
            "phone": "555-7812"
        },
        "expectedCloseDate": "2026-07-09T17:08:23.673Z"
    },
    {
        "_id": "d15",
        "title": "LexCorp License",
        "value": 2520,
        "stage": "proposal",
        "contact": {
            "_id": "c15",
            "firstName": "Joseph",
            "lastName": "Anderson",
            "email": "joseph.anderson@example.com",
            "companyName": "LexCorp",
            "type": "customer",
            "phone": "555-8287"
        },
        "expectedCloseDate": "2026-07-14T17:50:06.863Z"
    },
    {
        "_id": "d16",
        "title": "Hooli License",
        "value": 16743,
        "stage": "negotiation",
        "contact": {
            "_id": "c16",
            "firstName": "Betty",
            "lastName": "Thomas",
            "email": "betty.thomas@example.com",
            "companyName": "Hooli",
            "type": "churned",
            "phone": "555-4952"
        },
        "expectedCloseDate": "2026-07-10T00:23:49.514Z"
    },
    {
        "_id": "d17",
        "title": "Pied Piper License",
        "value": 9204,
        "stage": "closed_won",
        "contact": {
            "_id": "c17",
            "firstName": "Thomas",
            "lastName": "Taylor",
            "email": "thomas.taylor@example.com",
            "companyName": "Pied Piper",
            "type": "lead",
            "phone": "555-3256"
        },
        "expectedCloseDate": "2026-07-04T17:42:56.337Z"
    },
    {
        "_id": "d18",
        "title": "Aviato License",
        "value": 4776,
        "stage": "closed_lost",
        "contact": {
            "_id": "c18",
            "firstName": "Margaret",
            "lastName": "Moore",
            "email": "margaret.moore@example.com",
            "companyName": "Aviato",
            "type": "prospect",
            "phone": "555-8740"
        },
        "expectedCloseDate": "2026-07-03T20:19:39.256Z"
    },
    {
        "_id": "d19",
        "title": "Dunder Mifflin License",
        "value": 3958,
        "stage": "lead",
        "contact": {
            "_id": "c19",
            "firstName": "Charles",
            "lastName": "Jackson",
            "email": "charles.jackson@example.com",
            "companyName": "Dunder Mifflin",
            "type": "customer",
            "phone": "555-6922"
        },
        "expectedCloseDate": "2026-07-15T05:07:35.493Z"
    },
    {
        "_id": "d20",
        "title": "Wernham Hogg License",
        "value": 7083,
        "stage": "qualified",
        "contact": {
            "_id": "c20",
            "firstName": "Sandra",
            "lastName": "Martin",
            "email": "sandra.martin@example.com",
            "companyName": "Wernham Hogg",
            "type": "churned",
            "phone": "555-7008"
        },
        "expectedCloseDate": "2026-06-26T11:13:43.034Z"
    },
    {
        "_id": "d21",
        "title": "MomCorp License",
        "value": 5053,
        "stage": "proposal",
        "contact": {
            "_id": "c21",
            "firstName": "Christopher",
            "lastName": "Lee",
            "email": "christopher.lee@example.com",
            "companyName": "MomCorp",
            "type": "lead",
            "phone": "555-9788"
        },
        "expectedCloseDate": "2026-07-26T04:27:39.484Z"
    },
    {
        "_id": "d22",
        "title": "Krusty Krab License",
        "value": 6977,
        "stage": "negotiation",
        "contact": {
            "_id": "c22",
            "firstName": "Ashley",
            "lastName": "Perez",
            "email": "ashley.perez@example.com",
            "companyName": "Krusty Krab",
            "type": "prospect",
            "phone": "555-8830"
        },
        "expectedCloseDate": "2026-07-23T09:12:22.182Z"
    },
    {
        "_id": "d23",
        "title": "Los Pollos License",
        "value": 18940,
        "stage": "closed_won",
        "contact": {
            "_id": "c23",
            "firstName": "Daniel",
            "lastName": "Thompson",
            "email": "daniel.thompson@example.com",
            "companyName": "Los Pollos",
            "type": "customer",
            "phone": "555-7679"
        },
        "expectedCloseDate": "2026-07-25T16:08:06.154Z"
    },
    {
        "_id": "d24",
        "title": "Vandelay License",
        "value": 15242,
        "stage": "closed_lost",
        "contact": {
            "_id": "c24",
            "firstName": "Kimberly",
            "lastName": "White",
            "email": "kimberly.white@example.com",
            "companyName": "Vandelay",
            "type": "churned",
            "phone": "555-6880"
        },
        "expectedCloseDate": "2026-07-18T18:47:29.825Z"
    },
    {
        "_id": "d25",
        "title": "Bluth Co License",
        "value": 20629,
        "stage": "lead",
        "contact": {
            "_id": "c25",
            "firstName": "Matthew",
            "lastName": "Harris",
            "email": "matthew.harris@example.com",
            "companyName": "Bluth Co",
            "type": "lead",
            "phone": "555-9790"
        },
        "expectedCloseDate": "2026-07-08T17:21:51.123Z"
    },
    {
        "_id": "d26",
        "title": "Strickland License",
        "value": 5754,
        "stage": "qualified",
        "contact": {
            "_id": "c26",
            "firstName": "Donna",
            "lastName": "Sanchez",
            "email": "donna.sanchez@example.com",
            "companyName": "Strickland",
            "type": "prospect",
            "phone": "555-7368"
        },
        "expectedCloseDate": "2026-07-04T03:25:49.386Z"
    },
    {
        "_id": "d27",
        "title": "MacMillan License",
        "value": 6888,
        "stage": "proposal",
        "contact": {
            "_id": "c27",
            "firstName": "Anthony",
            "lastName": "Clark",
            "email": "anthony.clark@example.com",
            "companyName": "MacMillan",
            "type": "customer",
            "phone": "555-5104"
        },
        "expectedCloseDate": "2026-07-18T12:21:47.744Z"
    },
    {
        "_id": "d28",
        "title": "Prestige License",
        "value": 5142,
        "stage": "negotiation",
        "contact": {
            "_id": "c28",
            "firstName": "Carol",
            "lastName": "Ramirez",
            "email": "carol.ramirez@example.com",
            "companyName": "Prestige",
            "type": "churned",
            "phone": "555-2177"
        },
        "expectedCloseDate": "2026-07-12T10:21:24.813Z"
    },
    {
        "_id": "d29",
        "title": "Nakatomi License",
        "value": 20646,
        "stage": "closed_won",
        "contact": {
            "_id": "c29",
            "firstName": "Mark",
            "lastName": "Lewis",
            "email": "mark.lewis@example.com",
            "companyName": "Nakatomi",
            "type": "lead",
            "phone": "555-4365"
        },
        "expectedCloseDate": "2026-06-29T05:06:48.406Z"
    },
    {
        "_id": "d30",
        "title": "Omni License",
        "value": 14735,
        "stage": "closed_lost",
        "contact": {
            "_id": "c30",
            "firstName": "Michelle",
            "lastName": "Robinson",
            "email": "michelle.robinson@example.com",
            "companyName": "Omni",
            "type": "prospect",
            "phone": "555-8654"
        },
        "expectedCloseDate": "2026-07-01T01:34:04.020Z"
    },
    {
        "_id": "d31",
        "title": "Acme Corp License",
        "value": 14806,
        "stage": "lead",
        "contact": {
            "_id": "c31",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "customer",
            "phone": "555-9409"
        },
        "expectedCloseDate": "2026-07-07T06:27:01.018Z"
    },
    {
        "_id": "d32",
        "title": "Globex License",
        "value": 11567,
        "stage": "qualified",
        "contact": {
            "_id": "c32",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "churned",
            "phone": "555-4155"
        },
        "expectedCloseDate": "2026-07-08T17:40:57.861Z"
    },
    {
        "_id": "d33",
        "title": "Initech License",
        "value": 14881,
        "stage": "proposal",
        "contact": {
            "_id": "c33",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "lead",
            "phone": "555-6251"
        },
        "expectedCloseDate": "2026-07-17T00:42:23.979Z"
    },
    {
        "_id": "d34",
        "title": "Soylent License",
        "value": 7495,
        "stage": "negotiation",
        "contact": {
            "_id": "c34",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "prospect",
            "phone": "555-7072"
        },
        "expectedCloseDate": "2026-06-27T14:48:48.814Z"
    },
    {
        "_id": "d35",
        "title": "InGen License",
        "value": 5718,
        "stage": "closed_won",
        "contact": {
            "_id": "c35",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "customer",
            "phone": "555-1923"
        },
        "expectedCloseDate": "2026-07-04T05:36:39.958Z"
    }
];
  const activities = [
    {
        "_id": "act1",
        "type": "call",
        "title": "CALL with John",
        "dueDate": "2026-06-27T14:45:03.530Z",
        "isCompleted": true,
        "contact": {
            "_id": "c1",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "lead",
            "phone": "555-3718"
        }
    },
    {
        "_id": "act2",
        "type": "email",
        "title": "EMAIL with Jane",
        "dueDate": "2026-06-29T21:51:01.516Z",
        "isCompleted": true,
        "contact": {
            "_id": "c2",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "prospect",
            "phone": "555-3533"
        }
    },
    {
        "_id": "act3",
        "type": "meeting",
        "title": "MEETING with Michael",
        "dueDate": "2026-06-26T17:04:58.361Z",
        "isCompleted": false,
        "contact": {
            "_id": "c3",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "customer",
            "phone": "555-9453"
        }
    },
    {
        "_id": "act4",
        "type": "task",
        "title": "TASK with Emily",
        "dueDate": "2026-06-21T19:37:30.824Z",
        "isCompleted": false,
        "contact": {
            "_id": "c4",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "churned",
            "phone": "555-4781"
        }
    },
    {
        "_id": "act5",
        "type": "call",
        "title": "CALL with David",
        "dueDate": "2026-06-26T06:11:31.628Z",
        "isCompleted": true,
        "contact": {
            "_id": "c5",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "lead",
            "phone": "555-3074"
        }
    },
    {
        "_id": "act6",
        "type": "email",
        "title": "EMAIL with Sarah",
        "dueDate": "2026-06-26T20:44:11.757Z",
        "isCompleted": false,
        "contact": {
            "_id": "c6",
            "firstName": "Sarah",
            "lastName": "Garcia",
            "email": "sarah.garcia@example.com",
            "companyName": "Umbrella",
            "type": "prospect",
            "phone": "555-4202"
        }
    },
    {
        "_id": "act7",
        "type": "meeting",
        "title": "MEETING with James",
        "dueDate": "2026-06-28T05:14:24.884Z",
        "isCompleted": true,
        "contact": {
            "_id": "c7",
            "firstName": "James",
            "lastName": "Miller",
            "email": "james.miller@example.com",
            "companyName": "Stark Ind",
            "type": "customer",
            "phone": "555-8725"
        }
    },
    {
        "_id": "act8",
        "type": "task",
        "title": "TASK with Jessica",
        "dueDate": "2026-06-27T13:20:05.004Z",
        "isCompleted": true,
        "contact": {
            "_id": "c8",
            "firstName": "Jessica",
            "lastName": "Davis",
            "email": "jessica.davis@example.com",
            "companyName": "Wayne Ent",
            "type": "churned",
            "phone": "555-2240"
        }
    },
    {
        "_id": "act9",
        "type": "call",
        "title": "CALL with Robert",
        "dueDate": "2026-06-24T10:49:51.170Z",
        "isCompleted": true,
        "contact": {
            "_id": "c9",
            "firstName": "Robert",
            "lastName": "Rodriguez",
            "email": "robert.rodriguez@example.com",
            "companyName": "Cyberdyne",
            "type": "lead",
            "phone": "555-2370"
        }
    },
    {
        "_id": "act10",
        "type": "email",
        "title": "EMAIL with Lisa",
        "dueDate": "2026-06-26T19:43:16.190Z",
        "isCompleted": false,
        "contact": {
            "_id": "c10",
            "firstName": "Lisa",
            "lastName": "Martinez",
            "email": "lisa.martinez@example.com",
            "companyName": "Massive Dynamic",
            "type": "prospect",
            "phone": "555-8111"
        }
    },
    {
        "_id": "act11",
        "type": "meeting",
        "title": "MEETING with William",
        "dueDate": "2026-06-30T02:39:02.294Z",
        "isCompleted": true,
        "contact": {
            "_id": "c11",
            "firstName": "William",
            "lastName": "Hernandez",
            "email": "william.hernandez@example.com",
            "companyName": "Oscorp",
            "type": "customer",
            "phone": "555-9564"
        }
    },
    {
        "_id": "act12",
        "type": "task",
        "title": "TASK with Karen",
        "dueDate": "2026-06-26T09:00:11.014Z",
        "isCompleted": true,
        "contact": {
            "_id": "c12",
            "firstName": "Karen",
            "lastName": "Lopez",
            "email": "karen.lopez@example.com",
            "companyName": "Gekko",
            "type": "churned",
            "phone": "555-8993"
        }
    },
    {
        "_id": "act13",
        "type": "call",
        "title": "CALL with Richard",
        "dueDate": "2026-06-25T15:31:08.136Z",
        "isCompleted": true,
        "contact": {
            "_id": "c13",
            "firstName": "Richard",
            "lastName": "Gonzalez",
            "email": "richard.gonzalez@example.com",
            "companyName": "Tyrell",
            "type": "lead",
            "phone": "555-9589"
        }
    },
    {
        "_id": "act14",
        "type": "email",
        "title": "EMAIL with Nancy",
        "dueDate": "2026-06-26T17:40:33.140Z",
        "isCompleted": false,
        "contact": {
            "_id": "c14",
            "firstName": "Nancy",
            "lastName": "Wilson",
            "email": "nancy.wilson@example.com",
            "companyName": "Weyland",
            "type": "prospect",
            "phone": "555-7812"
        }
    },
    {
        "_id": "act15",
        "type": "meeting",
        "title": "MEETING with Joseph",
        "dueDate": "2026-06-30T14:37:32.388Z",
        "isCompleted": false,
        "contact": {
            "_id": "c15",
            "firstName": "Joseph",
            "lastName": "Anderson",
            "email": "joseph.anderson@example.com",
            "companyName": "LexCorp",
            "type": "customer",
            "phone": "555-8287"
        }
    },
    {
        "_id": "act16",
        "type": "task",
        "title": "TASK with Betty",
        "dueDate": "2026-06-24T18:10:13.568Z",
        "isCompleted": false,
        "contact": {
            "_id": "c16",
            "firstName": "Betty",
            "lastName": "Thomas",
            "email": "betty.thomas@example.com",
            "companyName": "Hooli",
            "type": "churned",
            "phone": "555-4952"
        }
    },
    {
        "_id": "act17",
        "type": "call",
        "title": "CALL with Thomas",
        "dueDate": "2026-06-25T01:44:18.932Z",
        "isCompleted": false,
        "contact": {
            "_id": "c17",
            "firstName": "Thomas",
            "lastName": "Taylor",
            "email": "thomas.taylor@example.com",
            "companyName": "Pied Piper",
            "type": "lead",
            "phone": "555-3256"
        }
    },
    {
        "_id": "act18",
        "type": "email",
        "title": "EMAIL with Margaret",
        "dueDate": "2026-07-01T00:20:17.827Z",
        "isCompleted": false,
        "contact": {
            "_id": "c18",
            "firstName": "Margaret",
            "lastName": "Moore",
            "email": "margaret.moore@example.com",
            "companyName": "Aviato",
            "type": "prospect",
            "phone": "555-8740"
        }
    },
    {
        "_id": "act19",
        "type": "meeting",
        "title": "MEETING with Charles",
        "dueDate": "2026-06-29T23:40:24.034Z",
        "isCompleted": true,
        "contact": {
            "_id": "c19",
            "firstName": "Charles",
            "lastName": "Jackson",
            "email": "charles.jackson@example.com",
            "companyName": "Dunder Mifflin",
            "type": "customer",
            "phone": "555-6922"
        }
    },
    {
        "_id": "act20",
        "type": "task",
        "title": "TASK with Sandra",
        "dueDate": "2026-06-29T11:02:05.601Z",
        "isCompleted": false,
        "contact": {
            "_id": "c20",
            "firstName": "Sandra",
            "lastName": "Martin",
            "email": "sandra.martin@example.com",
            "companyName": "Wernham Hogg",
            "type": "churned",
            "phone": "555-7008"
        }
    },
    {
        "_id": "act21",
        "type": "call",
        "title": "CALL with Christopher",
        "dueDate": "2026-06-23T04:12:11.150Z",
        "isCompleted": false,
        "contact": {
            "_id": "c21",
            "firstName": "Christopher",
            "lastName": "Lee",
            "email": "christopher.lee@example.com",
            "companyName": "MomCorp",
            "type": "lead",
            "phone": "555-9788"
        }
    },
    {
        "_id": "act22",
        "type": "email",
        "title": "EMAIL with Ashley",
        "dueDate": "2026-06-23T21:53:43.402Z",
        "isCompleted": true,
        "contact": {
            "_id": "c22",
            "firstName": "Ashley",
            "lastName": "Perez",
            "email": "ashley.perez@example.com",
            "companyName": "Krusty Krab",
            "type": "prospect",
            "phone": "555-8830"
        }
    },
    {
        "_id": "act23",
        "type": "meeting",
        "title": "MEETING with Daniel",
        "dueDate": "2026-06-28T22:38:49.049Z",
        "isCompleted": false,
        "contact": {
            "_id": "c23",
            "firstName": "Daniel",
            "lastName": "Thompson",
            "email": "daniel.thompson@example.com",
            "companyName": "Los Pollos",
            "type": "customer",
            "phone": "555-7679"
        }
    },
    {
        "_id": "act24",
        "type": "task",
        "title": "TASK with Kimberly",
        "dueDate": "2026-06-22T10:46:26.899Z",
        "isCompleted": true,
        "contact": {
            "_id": "c24",
            "firstName": "Kimberly",
            "lastName": "White",
            "email": "kimberly.white@example.com",
            "companyName": "Vandelay",
            "type": "churned",
            "phone": "555-6880"
        }
    },
    {
        "_id": "act25",
        "type": "call",
        "title": "CALL with Matthew",
        "dueDate": "2026-06-29T11:19:24.836Z",
        "isCompleted": true,
        "contact": {
            "_id": "c25",
            "firstName": "Matthew",
            "lastName": "Harris",
            "email": "matthew.harris@example.com",
            "companyName": "Bluth Co",
            "type": "lead",
            "phone": "555-9790"
        }
    },
    {
        "_id": "act26",
        "type": "email",
        "title": "EMAIL with Donna",
        "dueDate": "2026-06-27T12:39:53.447Z",
        "isCompleted": false,
        "contact": {
            "_id": "c26",
            "firstName": "Donna",
            "lastName": "Sanchez",
            "email": "donna.sanchez@example.com",
            "companyName": "Strickland",
            "type": "prospect",
            "phone": "555-7368"
        }
    },
    {
        "_id": "act27",
        "type": "meeting",
        "title": "MEETING with Anthony",
        "dueDate": "2026-06-25T13:56:28.980Z",
        "isCompleted": true,
        "contact": {
            "_id": "c27",
            "firstName": "Anthony",
            "lastName": "Clark",
            "email": "anthony.clark@example.com",
            "companyName": "MacMillan",
            "type": "customer",
            "phone": "555-5104"
        }
    },
    {
        "_id": "act28",
        "type": "task",
        "title": "TASK with Carol",
        "dueDate": "2026-06-30T00:34:45.805Z",
        "isCompleted": false,
        "contact": {
            "_id": "c28",
            "firstName": "Carol",
            "lastName": "Ramirez",
            "email": "carol.ramirez@example.com",
            "companyName": "Prestige",
            "type": "churned",
            "phone": "555-2177"
        }
    },
    {
        "_id": "act29",
        "type": "call",
        "title": "CALL with Mark",
        "dueDate": "2026-06-27T03:40:18.459Z",
        "isCompleted": true,
        "contact": {
            "_id": "c29",
            "firstName": "Mark",
            "lastName": "Lewis",
            "email": "mark.lewis@example.com",
            "companyName": "Nakatomi",
            "type": "lead",
            "phone": "555-4365"
        }
    },
    {
        "_id": "act30",
        "type": "email",
        "title": "EMAIL with Michelle",
        "dueDate": "2026-06-23T22:59:41.434Z",
        "isCompleted": true,
        "contact": {
            "_id": "c30",
            "firstName": "Michelle",
            "lastName": "Robinson",
            "email": "michelle.robinson@example.com",
            "companyName": "Omni",
            "type": "prospect",
            "phone": "555-8654"
        }
    },
    {
        "_id": "act31",
        "type": "meeting",
        "title": "MEETING with John",
        "dueDate": "2026-06-26T05:37:15.610Z",
        "isCompleted": false,
        "contact": {
            "_id": "c31",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "customer",
            "phone": "555-9409"
        }
    },
    {
        "_id": "act32",
        "type": "task",
        "title": "TASK with Jane",
        "dueDate": "2026-06-22T18:15:02.944Z",
        "isCompleted": false,
        "contact": {
            "_id": "c32",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "churned",
            "phone": "555-4155"
        }
    },
    {
        "_id": "act33",
        "type": "call",
        "title": "CALL with Michael",
        "dueDate": "2026-06-25T01:42:11.401Z",
        "isCompleted": true,
        "contact": {
            "_id": "c33",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "lead",
            "phone": "555-6251"
        }
    },
    {
        "_id": "act34",
        "type": "email",
        "title": "EMAIL with Emily",
        "dueDate": "2026-06-30T03:19:39.951Z",
        "isCompleted": true,
        "contact": {
            "_id": "c34",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "prospect",
            "phone": "555-7072"
        }
    },
    {
        "_id": "act35",
        "type": "meeting",
        "title": "MEETING with David",
        "dueDate": "2026-06-29T23:55:29.664Z",
        "isCompleted": true,
        "contact": {
            "_id": "c35",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "customer",
            "phone": "555-1923"
        }
    }
];
  const subscriptions = [
    {
        "_id": "sub1",
        "customer": {
            "_id": "c1",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "lead",
            "phone": "555-3718"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-14T00:37:02.717Z",
        "amount": 29
    },
    {
        "_id": "sub2",
        "customer": {
            "_id": "c2",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "prospect",
            "phone": "555-3533"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-09T10:09:50.003Z",
        "amount": 99
    },
    {
        "_id": "sub3",
        "customer": {
            "_id": "c3",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "customer",
            "phone": "555-9453"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-05T01:15:42.613Z",
        "amount": 299
    },
    {
        "_id": "sub4",
        "customer": {
            "_id": "c4",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "churned",
            "phone": "555-4781"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-08T17:20:37.449Z",
        "amount": 290
    },
    {
        "_id": "sub5",
        "customer": {
            "_id": "c5",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "lead",
            "phone": "555-3074"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-19T05:21:54.735Z",
        "amount": 990
    },
    {
        "_id": "sub6",
        "customer": {
            "_id": "c6",
            "firstName": "Sarah",
            "lastName": "Garcia",
            "email": "sarah.garcia@example.com",
            "companyName": "Umbrella",
            "type": "prospect",
            "phone": "555-4202"
        },
        "plan": {
            "_id": "p6",
            "name": "Enterprise (Annual)",
            "price": 2990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-14T12:01:48.597Z",
        "amount": 2990
    },
    {
        "_id": "sub7",
        "customer": {
            "_id": "c7",
            "firstName": "James",
            "lastName": "Miller",
            "email": "james.miller@example.com",
            "companyName": "Stark Ind",
            "type": "customer",
            "phone": "555-8725"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-02T14:48:39.648Z",
        "amount": 29
    },
    {
        "_id": "sub8",
        "customer": {
            "_id": "c8",
            "firstName": "Jessica",
            "lastName": "Davis",
            "email": "jessica.davis@example.com",
            "companyName": "Wayne Ent",
            "type": "churned",
            "phone": "555-2240"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-06T18:44:23.271Z",
        "amount": 99
    },
    {
        "_id": "sub9",
        "customer": {
            "_id": "c9",
            "firstName": "Robert",
            "lastName": "Rodriguez",
            "email": "robert.rodriguez@example.com",
            "companyName": "Cyberdyne",
            "type": "lead",
            "phone": "555-2370"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-12T07:31:53.026Z",
        "amount": 299
    },
    {
        "_id": "sub10",
        "customer": {
            "_id": "c10",
            "firstName": "Lisa",
            "lastName": "Martinez",
            "email": "lisa.martinez@example.com",
            "companyName": "Massive Dynamic",
            "type": "prospect",
            "phone": "555-8111"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-05T13:53:43.113Z",
        "amount": 290
    },
    {
        "_id": "sub11",
        "customer": {
            "_id": "c11",
            "firstName": "William",
            "lastName": "Hernandez",
            "email": "william.hernandez@example.com",
            "companyName": "Oscorp",
            "type": "customer",
            "phone": "555-9564"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-25T17:20:33.052Z",
        "amount": 990
    },
    {
        "_id": "sub12",
        "customer": {
            "_id": "c12",
            "firstName": "Karen",
            "lastName": "Lopez",
            "email": "karen.lopez@example.com",
            "companyName": "Gekko",
            "type": "churned",
            "phone": "555-8993"
        },
        "plan": {
            "_id": "p6",
            "name": "Enterprise (Annual)",
            "price": 2990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM",
                "2 months free"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-11T15:08:52.260Z",
        "amount": 2990
    },
    {
        "_id": "sub13",
        "customer": {
            "_id": "c13",
            "firstName": "Richard",
            "lastName": "Gonzalez",
            "email": "richard.gonzalez@example.com",
            "companyName": "Tyrell",
            "type": "lead",
            "phone": "555-9589"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-03T22:19:44.097Z",
        "amount": 29
    },
    {
        "_id": "sub14",
        "customer": {
            "_id": "c14",
            "firstName": "Nancy",
            "lastName": "Wilson",
            "email": "nancy.wilson@example.com",
            "companyName": "Weyland",
            "type": "prospect",
            "phone": "555-7812"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-06-28T21:28:34.296Z",
        "amount": 99
    },
    {
        "_id": "sub15",
        "customer": {
            "_id": "c15",
            "firstName": "Joseph",
            "lastName": "Anderson",
            "email": "joseph.anderson@example.com",
            "companyName": "LexCorp",
            "type": "customer",
            "phone": "555-8287"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-01T14:30:10.815Z",
        "amount": 299
    },
    {
        "_id": "sub16",
        "customer": {
            "_id": "c16",
            "firstName": "Betty",
            "lastName": "Thomas",
            "email": "betty.thomas@example.com",
            "companyName": "Hooli",
            "type": "churned",
            "phone": "555-4952"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-09T12:07:22.276Z",
        "amount": 290
    },
    {
        "_id": "sub17",
        "customer": {
            "_id": "c17",
            "firstName": "Thomas",
            "lastName": "Taylor",
            "email": "thomas.taylor@example.com",
            "companyName": "Pied Piper",
            "type": "lead",
            "phone": "555-3256"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-06-29T04:40:13.049Z",
        "amount": 990
    },
    {
        "_id": "sub18",
        "customer": {
            "_id": "c18",
            "firstName": "Margaret",
            "lastName": "Moore",
            "email": "margaret.moore@example.com",
            "companyName": "Aviato",
            "type": "prospect",
            "phone": "555-8740"
        },
        "plan": {
            "_id": "p6",
            "name": "Enterprise (Annual)",
            "price": 2990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-06T05:18:56.401Z",
        "amount": 2990
    },
    {
        "_id": "sub19",
        "customer": {
            "_id": "c19",
            "firstName": "Charles",
            "lastName": "Jackson",
            "email": "charles.jackson@example.com",
            "companyName": "Dunder Mifflin",
            "type": "customer",
            "phone": "555-6922"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-04T20:15:39.157Z",
        "amount": 29
    },
    {
        "_id": "sub20",
        "customer": {
            "_id": "c20",
            "firstName": "Sandra",
            "lastName": "Martin",
            "email": "sandra.martin@example.com",
            "companyName": "Wernham Hogg",
            "type": "churned",
            "phone": "555-7008"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-23T21:57:06.761Z",
        "amount": 99
    },
    {
        "_id": "sub21",
        "customer": {
            "_id": "c21",
            "firstName": "Christopher",
            "lastName": "Lee",
            "email": "christopher.lee@example.com",
            "companyName": "MomCorp",
            "type": "lead",
            "phone": "555-9788"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-23T18:31:09.657Z",
        "amount": 299
    },
    {
        "_id": "sub22",
        "customer": {
            "_id": "c22",
            "firstName": "Ashley",
            "lastName": "Perez",
            "email": "ashley.perez@example.com",
            "companyName": "Krusty Krab",
            "type": "prospect",
            "phone": "555-8830"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-06T19:45:20.822Z",
        "amount": 290
    },
    {
        "_id": "sub23",
        "customer": {
            "_id": "c23",
            "firstName": "Daniel",
            "lastName": "Thompson",
            "email": "daniel.thompson@example.com",
            "companyName": "Los Pollos",
            "type": "customer",
            "phone": "555-7679"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-05T00:01:09.698Z",
        "amount": 990
    },
    {
        "_id": "sub24",
        "customer": {
            "_id": "c24",
            "firstName": "Kimberly",
            "lastName": "White",
            "email": "kimberly.white@example.com",
            "companyName": "Vandelay",
            "type": "churned",
            "phone": "555-6880"
        },
        "plan": {
            "_id": "p6",
            "name": "Enterprise (Annual)",
            "price": 2990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM",
                "2 months free"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-06-26T19:10:41.309Z",
        "amount": 2990
    },
    {
        "_id": "sub25",
        "customer": {
            "_id": "c25",
            "firstName": "Matthew",
            "lastName": "Harris",
            "email": "matthew.harris@example.com",
            "companyName": "Bluth Co",
            "type": "lead",
            "phone": "555-9790"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-04T16:51:41.235Z",
        "amount": 29
    },
    {
        "_id": "sub26",
        "customer": {
            "_id": "c26",
            "firstName": "Donna",
            "lastName": "Sanchez",
            "email": "donna.sanchez@example.com",
            "companyName": "Strickland",
            "type": "prospect",
            "phone": "555-7368"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-02T06:24:34.277Z",
        "amount": 99
    },
    {
        "_id": "sub27",
        "customer": {
            "_id": "c27",
            "firstName": "Anthony",
            "lastName": "Clark",
            "email": "anthony.clark@example.com",
            "companyName": "MacMillan",
            "type": "customer",
            "phone": "555-5104"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-21T02:40:54.460Z",
        "amount": 299
    },
    {
        "_id": "sub28",
        "customer": {
            "_id": "c28",
            "firstName": "Carol",
            "lastName": "Ramirez",
            "email": "carol.ramirez@example.com",
            "companyName": "Prestige",
            "type": "churned",
            "phone": "555-2177"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-13T03:27:10.181Z",
        "amount": 290
    },
    {
        "_id": "sub29",
        "customer": {
            "_id": "c29",
            "firstName": "Mark",
            "lastName": "Lewis",
            "email": "mark.lewis@example.com",
            "companyName": "Nakatomi",
            "type": "lead",
            "phone": "555-4365"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-10T03:12:09.779Z",
        "amount": 990
    },
    {
        "_id": "sub30",
        "customer": {
            "_id": "c30",
            "firstName": "Michelle",
            "lastName": "Robinson",
            "email": "michelle.robinson@example.com",
            "companyName": "Omni",
            "type": "prospect",
            "phone": "555-8654"
        },
        "plan": {
            "_id": "p6",
            "name": "Enterprise (Annual)",
            "price": 2990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-06-27T23:44:02.263Z",
        "amount": 2990
    },
    {
        "_id": "sub31",
        "customer": {
            "_id": "c31",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "customer",
            "phone": "555-9409"
        },
        "plan": {
            "_id": "p1",
            "name": "Starter",
            "price": 29,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-04T16:02:16.462Z",
        "amount": 29
    },
    {
        "_id": "sub32",
        "customer": {
            "_id": "c32",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "churned",
            "phone": "555-4155"
        },
        "plan": {
            "_id": "p2",
            "name": "Pro",
            "price": 99,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics"
            ]
        },
        "status": "trialing",
        "currentPeriodEnd": "2026-07-06T11:01:15.134Z",
        "amount": 99
    },
    {
        "_id": "sub33",
        "customer": {
            "_id": "c33",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "lead",
            "phone": "555-6251"
        },
        "plan": {
            "_id": "p3",
            "name": "Enterprise",
            "price": 299,
            "interval": "monthly",
            "isActive": true,
            "features": [
                "Custom limits",
                "24/7 support",
                "Dedicated CSM"
            ]
        },
        "status": "active",
        "currentPeriodEnd": "2026-07-12T22:31:54.341Z",
        "amount": 299
    },
    {
        "_id": "sub34",
        "customer": {
            "_id": "c34",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "prospect",
            "phone": "555-7072"
        },
        "plan": {
            "_id": "p4",
            "name": "Starter (Annual)",
            "price": 290,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Up to 5 users",
                "Basic support",
                "2 months free"
            ]
        },
        "status": "past_due",
        "currentPeriodEnd": "2026-07-26T00:54:50.786Z",
        "amount": 290
    },
    {
        "_id": "sub35",
        "customer": {
            "_id": "c35",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "customer",
            "phone": "555-1923"
        },
        "plan": {
            "_id": "p5",
            "name": "Pro (Annual)",
            "price": 990,
            "interval": "annual",
            "isActive": true,
            "features": [
                "Unlimited users",
                "Priority support",
                "Advanced analytics",
                "2 months free"
            ]
        },
        "status": "canceled",
        "currentPeriodEnd": "2026-07-11T05:53:16.767Z",
        "amount": 990
    }
];
  const invoices = [
    {
        "_id": "inv1",
        "invoiceNumber": "INV-2023-001",
        "customer": {
            "_id": "c1",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "lead",
            "phone": "555-3718"
        },
        "amount": 2908,
        "status": "paid",
        "dueDate": "2026-06-25T05:32:08.732Z"
    },
    {
        "_id": "inv2",
        "invoiceNumber": "INV-2023-002",
        "customer": {
            "_id": "c2",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "prospect",
            "phone": "555-3533"
        },
        "amount": 2730,
        "status": "pending",
        "dueDate": "2026-07-15T04:58:17.799Z"
    },
    {
        "_id": "inv3",
        "invoiceNumber": "INV-2023-003",
        "customer": {
            "_id": "c3",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "customer",
            "phone": "555-9453"
        },
        "amount": 2844,
        "status": "overdue",
        "dueDate": "2026-07-03T08:44:21.644Z"
    },
    {
        "_id": "inv4",
        "invoiceNumber": "INV-2023-004",
        "customer": {
            "_id": "c4",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "churned",
            "phone": "555-4781"
        },
        "amount": 4013,
        "status": "draft",
        "dueDate": "2026-07-02T13:38:31.402Z"
    },
    {
        "_id": "inv5",
        "invoiceNumber": "INV-2023-005",
        "customer": {
            "_id": "c5",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "lead",
            "phone": "555-3074"
        },
        "amount": 3884,
        "status": "paid",
        "dueDate": "2026-07-05T20:44:22.820Z"
    },
    {
        "_id": "inv6",
        "invoiceNumber": "INV-2023-006",
        "customer": {
            "_id": "c6",
            "firstName": "Sarah",
            "lastName": "Garcia",
            "email": "sarah.garcia@example.com",
            "companyName": "Umbrella",
            "type": "prospect",
            "phone": "555-4202"
        },
        "amount": 791,
        "status": "pending",
        "dueDate": "2026-07-07T18:01:21.097Z"
    },
    {
        "_id": "inv7",
        "invoiceNumber": "INV-2023-007",
        "customer": {
            "_id": "c7",
            "firstName": "James",
            "lastName": "Miller",
            "email": "james.miller@example.com",
            "companyName": "Stark Ind",
            "type": "customer",
            "phone": "555-8725"
        },
        "amount": 4696,
        "status": "overdue",
        "dueDate": "2026-07-13T02:29:42.940Z"
    },
    {
        "_id": "inv8",
        "invoiceNumber": "INV-2023-008",
        "customer": {
            "_id": "c8",
            "firstName": "Jessica",
            "lastName": "Davis",
            "email": "jessica.davis@example.com",
            "companyName": "Wayne Ent",
            "type": "churned",
            "phone": "555-2240"
        },
        "amount": 3882,
        "status": "draft",
        "dueDate": "2026-06-24T23:13:20.515Z"
    },
    {
        "_id": "inv9",
        "invoiceNumber": "INV-2023-009",
        "customer": {
            "_id": "c9",
            "firstName": "Robert",
            "lastName": "Rodriguez",
            "email": "robert.rodriguez@example.com",
            "companyName": "Cyberdyne",
            "type": "lead",
            "phone": "555-2370"
        },
        "amount": 2149,
        "status": "paid",
        "dueDate": "2026-07-15T15:25:37.843Z"
    },
    {
        "_id": "inv10",
        "invoiceNumber": "INV-2023-010",
        "customer": {
            "_id": "c10",
            "firstName": "Lisa",
            "lastName": "Martinez",
            "email": "lisa.martinez@example.com",
            "companyName": "Massive Dynamic",
            "type": "prospect",
            "phone": "555-8111"
        },
        "amount": 2198,
        "status": "pending",
        "dueDate": "2026-07-07T07:55:01.943Z"
    },
    {
        "_id": "inv11",
        "invoiceNumber": "INV-2023-011",
        "customer": {
            "_id": "c11",
            "firstName": "William",
            "lastName": "Hernandez",
            "email": "william.hernandez@example.com",
            "companyName": "Oscorp",
            "type": "customer",
            "phone": "555-9564"
        },
        "amount": 3185,
        "status": "overdue",
        "dueDate": "2026-06-21T00:22:05.075Z"
    },
    {
        "_id": "inv12",
        "invoiceNumber": "INV-2023-012",
        "customer": {
            "_id": "c12",
            "firstName": "Karen",
            "lastName": "Lopez",
            "email": "karen.lopez@example.com",
            "companyName": "Gekko",
            "type": "churned",
            "phone": "555-8993"
        },
        "amount": 3134,
        "status": "draft",
        "dueDate": "2026-07-17T11:31:30.361Z"
    },
    {
        "_id": "inv13",
        "invoiceNumber": "INV-2023-013",
        "customer": {
            "_id": "c13",
            "firstName": "Richard",
            "lastName": "Gonzalez",
            "email": "richard.gonzalez@example.com",
            "companyName": "Tyrell",
            "type": "lead",
            "phone": "555-9589"
        },
        "amount": 4549,
        "status": "paid",
        "dueDate": "2026-07-04T09:11:09.754Z"
    },
    {
        "_id": "inv14",
        "invoiceNumber": "INV-2023-014",
        "customer": {
            "_id": "c14",
            "firstName": "Nancy",
            "lastName": "Wilson",
            "email": "nancy.wilson@example.com",
            "companyName": "Weyland",
            "type": "prospect",
            "phone": "555-7812"
        },
        "amount": 3066,
        "status": "pending",
        "dueDate": "2026-07-12T15:19:58.974Z"
    },
    {
        "_id": "inv15",
        "invoiceNumber": "INV-2023-015",
        "customer": {
            "_id": "c15",
            "firstName": "Joseph",
            "lastName": "Anderson",
            "email": "joseph.anderson@example.com",
            "companyName": "LexCorp",
            "type": "customer",
            "phone": "555-8287"
        },
        "amount": 935,
        "status": "overdue",
        "dueDate": "2026-07-07T21:04:02.768Z"
    },
    {
        "_id": "inv16",
        "invoiceNumber": "INV-2023-016",
        "customer": {
            "_id": "c16",
            "firstName": "Betty",
            "lastName": "Thomas",
            "email": "betty.thomas@example.com",
            "companyName": "Hooli",
            "type": "churned",
            "phone": "555-4952"
        },
        "amount": 4755,
        "status": "draft",
        "dueDate": "2026-07-11T10:59:15.285Z"
    },
    {
        "_id": "inv17",
        "invoiceNumber": "INV-2023-017",
        "customer": {
            "_id": "c17",
            "firstName": "Thomas",
            "lastName": "Taylor",
            "email": "thomas.taylor@example.com",
            "companyName": "Pied Piper",
            "type": "lead",
            "phone": "555-3256"
        },
        "amount": 1643,
        "status": "paid",
        "dueDate": "2026-06-22T08:14:39.774Z"
    },
    {
        "_id": "inv18",
        "invoiceNumber": "INV-2023-018",
        "customer": {
            "_id": "c18",
            "firstName": "Margaret",
            "lastName": "Moore",
            "email": "margaret.moore@example.com",
            "companyName": "Aviato",
            "type": "prospect",
            "phone": "555-8740"
        },
        "amount": 3757,
        "status": "pending",
        "dueDate": "2026-07-04T07:34:31.993Z"
    },
    {
        "_id": "inv19",
        "invoiceNumber": "INV-2023-019",
        "customer": {
            "_id": "c19",
            "firstName": "Charles",
            "lastName": "Jackson",
            "email": "charles.jackson@example.com",
            "companyName": "Dunder Mifflin",
            "type": "customer",
            "phone": "555-6922"
        },
        "amount": 136,
        "status": "overdue",
        "dueDate": "2026-07-07T05:03:58.059Z"
    },
    {
        "_id": "inv20",
        "invoiceNumber": "INV-2023-020",
        "customer": {
            "_id": "c20",
            "firstName": "Sandra",
            "lastName": "Martin",
            "email": "sandra.martin@example.com",
            "companyName": "Wernham Hogg",
            "type": "churned",
            "phone": "555-7008"
        },
        "amount": 4930,
        "status": "draft",
        "dueDate": "2026-06-27T05:17:11.584Z"
    },
    {
        "_id": "inv21",
        "invoiceNumber": "INV-2023-021",
        "customer": {
            "_id": "c21",
            "firstName": "Christopher",
            "lastName": "Lee",
            "email": "christopher.lee@example.com",
            "companyName": "MomCorp",
            "type": "lead",
            "phone": "555-9788"
        },
        "amount": 228,
        "status": "paid",
        "dueDate": "2026-07-18T04:42:14.405Z"
    },
    {
        "_id": "inv22",
        "invoiceNumber": "INV-2023-022",
        "customer": {
            "_id": "c22",
            "firstName": "Ashley",
            "lastName": "Perez",
            "email": "ashley.perez@example.com",
            "companyName": "Krusty Krab",
            "type": "prospect",
            "phone": "555-8830"
        },
        "amount": 787,
        "status": "pending",
        "dueDate": "2026-07-06T18:49:58.124Z"
    },
    {
        "_id": "inv23",
        "invoiceNumber": "INV-2023-023",
        "customer": {
            "_id": "c23",
            "firstName": "Daniel",
            "lastName": "Thompson",
            "email": "daniel.thompson@example.com",
            "companyName": "Los Pollos",
            "type": "customer",
            "phone": "555-7679"
        },
        "amount": 1625,
        "status": "overdue",
        "dueDate": "2026-07-03T00:00:15.740Z"
    },
    {
        "_id": "inv24",
        "invoiceNumber": "INV-2023-024",
        "customer": {
            "_id": "c24",
            "firstName": "Kimberly",
            "lastName": "White",
            "email": "kimberly.white@example.com",
            "companyName": "Vandelay",
            "type": "churned",
            "phone": "555-6880"
        },
        "amount": 3718,
        "status": "draft",
        "dueDate": "2026-06-21T15:08:13.316Z"
    },
    {
        "_id": "inv25",
        "invoiceNumber": "INV-2023-025",
        "customer": {
            "_id": "c25",
            "firstName": "Matthew",
            "lastName": "Harris",
            "email": "matthew.harris@example.com",
            "companyName": "Bluth Co",
            "type": "lead",
            "phone": "555-9790"
        },
        "amount": 923,
        "status": "paid",
        "dueDate": "2026-07-03T00:15:52.902Z"
    },
    {
        "_id": "inv26",
        "invoiceNumber": "INV-2023-026",
        "customer": {
            "_id": "c26",
            "firstName": "Donna",
            "lastName": "Sanchez",
            "email": "donna.sanchez@example.com",
            "companyName": "Strickland",
            "type": "prospect",
            "phone": "555-7368"
        },
        "amount": 285,
        "status": "pending",
        "dueDate": "2026-06-23T01:50:15.290Z"
    },
    {
        "_id": "inv27",
        "invoiceNumber": "INV-2023-027",
        "customer": {
            "_id": "c27",
            "firstName": "Anthony",
            "lastName": "Clark",
            "email": "anthony.clark@example.com",
            "companyName": "MacMillan",
            "type": "customer",
            "phone": "555-5104"
        },
        "amount": 1066,
        "status": "overdue",
        "dueDate": "2026-06-30T18:47:02.650Z"
    },
    {
        "_id": "inv28",
        "invoiceNumber": "INV-2023-028",
        "customer": {
            "_id": "c28",
            "firstName": "Carol",
            "lastName": "Ramirez",
            "email": "carol.ramirez@example.com",
            "companyName": "Prestige",
            "type": "churned",
            "phone": "555-2177"
        },
        "amount": 1636,
        "status": "draft",
        "dueDate": "2026-07-05T14:36:59.458Z"
    },
    {
        "_id": "inv29",
        "invoiceNumber": "INV-2023-029",
        "customer": {
            "_id": "c29",
            "firstName": "Mark",
            "lastName": "Lewis",
            "email": "mark.lewis@example.com",
            "companyName": "Nakatomi",
            "type": "lead",
            "phone": "555-4365"
        },
        "amount": 1007,
        "status": "paid",
        "dueDate": "2026-07-15T09:35:48.174Z"
    },
    {
        "_id": "inv30",
        "invoiceNumber": "INV-2023-030",
        "customer": {
            "_id": "c30",
            "firstName": "Michelle",
            "lastName": "Robinson",
            "email": "michelle.robinson@example.com",
            "companyName": "Omni",
            "type": "prospect",
            "phone": "555-8654"
        },
        "amount": 1103,
        "status": "pending",
        "dueDate": "2026-07-18T19:39:03.504Z"
    },
    {
        "_id": "inv31",
        "invoiceNumber": "INV-2023-031",
        "customer": {
            "_id": "c31",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "customer",
            "phone": "555-9409"
        },
        "amount": 358,
        "status": "overdue",
        "dueDate": "2026-07-13T17:48:13.301Z"
    },
    {
        "_id": "inv32",
        "invoiceNumber": "INV-2023-032",
        "customer": {
            "_id": "c32",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "churned",
            "phone": "555-4155"
        },
        "amount": 4051,
        "status": "draft",
        "dueDate": "2026-07-20T01:18:58.468Z"
    },
    {
        "_id": "inv33",
        "invoiceNumber": "INV-2023-033",
        "customer": {
            "_id": "c33",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "lead",
            "phone": "555-6251"
        },
        "amount": 1678,
        "status": "paid",
        "dueDate": "2026-07-15T19:18:48.144Z"
    },
    {
        "_id": "inv34",
        "invoiceNumber": "INV-2023-034",
        "customer": {
            "_id": "c34",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "prospect",
            "phone": "555-7072"
        },
        "amount": 4030,
        "status": "pending",
        "dueDate": "2026-07-16T14:05:09.145Z"
    },
    {
        "_id": "inv35",
        "invoiceNumber": "INV-2023-035",
        "customer": {
            "_id": "c35",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "customer",
            "phone": "555-1923"
        },
        "amount": 1365,
        "status": "overdue",
        "dueDate": "2026-07-02T17:48:59.261Z"
    }
];
  const quotes = [
    {
        "_id": "q1",
        "quoteNumber": "QT-2023-001",
        "customer": {
            "_id": "c1",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "lead",
            "phone": "555-3718"
        },
        "total": 7347,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q2",
        "quoteNumber": "QT-2023-002",
        "customer": {
            "_id": "c2",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "prospect",
            "phone": "555-3533"
        },
        "total": 6524,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q3",
        "quoteNumber": "QT-2023-003",
        "customer": {
            "_id": "c3",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "customer",
            "phone": "555-9453"
        },
        "total": 2503,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q4",
        "quoteNumber": "QT-2023-004",
        "customer": {
            "_id": "c4",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "churned",
            "phone": "555-4781"
        },
        "total": 5079,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q5",
        "quoteNumber": "QT-2023-005",
        "customer": {
            "_id": "c5",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "lead",
            "phone": "555-3074"
        },
        "total": 781,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q6",
        "quoteNumber": "QT-2023-006",
        "customer": {
            "_id": "c6",
            "firstName": "Sarah",
            "lastName": "Garcia",
            "email": "sarah.garcia@example.com",
            "companyName": "Umbrella",
            "type": "prospect",
            "phone": "555-4202"
        },
        "total": 5735,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q7",
        "quoteNumber": "QT-2023-007",
        "customer": {
            "_id": "c7",
            "firstName": "James",
            "lastName": "Miller",
            "email": "james.miller@example.com",
            "companyName": "Stark Ind",
            "type": "customer",
            "phone": "555-8725"
        },
        "total": 6439,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q8",
        "quoteNumber": "QT-2023-008",
        "customer": {
            "_id": "c8",
            "firstName": "Jessica",
            "lastName": "Davis",
            "email": "jessica.davis@example.com",
            "companyName": "Wayne Ent",
            "type": "churned",
            "phone": "555-2240"
        },
        "total": 1873,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q9",
        "quoteNumber": "QT-2023-009",
        "customer": {
            "_id": "c9",
            "firstName": "Robert",
            "lastName": "Rodriguez",
            "email": "robert.rodriguez@example.com",
            "companyName": "Cyberdyne",
            "type": "lead",
            "phone": "555-2370"
        },
        "total": 2154,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q10",
        "quoteNumber": "QT-2023-010",
        "customer": {
            "_id": "c10",
            "firstName": "Lisa",
            "lastName": "Martinez",
            "email": "lisa.martinez@example.com",
            "companyName": "Massive Dynamic",
            "type": "prospect",
            "phone": "555-8111"
        },
        "total": 6070,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q11",
        "quoteNumber": "QT-2023-011",
        "customer": {
            "_id": "c11",
            "firstName": "William",
            "lastName": "Hernandez",
            "email": "william.hernandez@example.com",
            "companyName": "Oscorp",
            "type": "customer",
            "phone": "555-9564"
        },
        "total": 661,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q12",
        "quoteNumber": "QT-2023-012",
        "customer": {
            "_id": "c12",
            "firstName": "Karen",
            "lastName": "Lopez",
            "email": "karen.lopez@example.com",
            "companyName": "Gekko",
            "type": "churned",
            "phone": "555-8993"
        },
        "total": 3172,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q13",
        "quoteNumber": "QT-2023-013",
        "customer": {
            "_id": "c13",
            "firstName": "Richard",
            "lastName": "Gonzalez",
            "email": "richard.gonzalez@example.com",
            "companyName": "Tyrell",
            "type": "lead",
            "phone": "555-9589"
        },
        "total": 3046,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q14",
        "quoteNumber": "QT-2023-014",
        "customer": {
            "_id": "c14",
            "firstName": "Nancy",
            "lastName": "Wilson",
            "email": "nancy.wilson@example.com",
            "companyName": "Weyland",
            "type": "prospect",
            "phone": "555-7812"
        },
        "total": 6466,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q15",
        "quoteNumber": "QT-2023-015",
        "customer": {
            "_id": "c15",
            "firstName": "Joseph",
            "lastName": "Anderson",
            "email": "joseph.anderson@example.com",
            "companyName": "LexCorp",
            "type": "customer",
            "phone": "555-8287"
        },
        "total": 8278,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q16",
        "quoteNumber": "QT-2023-016",
        "customer": {
            "_id": "c16",
            "firstName": "Betty",
            "lastName": "Thomas",
            "email": "betty.thomas@example.com",
            "companyName": "Hooli",
            "type": "churned",
            "phone": "555-4952"
        },
        "total": 10305,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q17",
        "quoteNumber": "QT-2023-017",
        "customer": {
            "_id": "c17",
            "firstName": "Thomas",
            "lastName": "Taylor",
            "email": "thomas.taylor@example.com",
            "companyName": "Pied Piper",
            "type": "lead",
            "phone": "555-3256"
        },
        "total": 8992,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q18",
        "quoteNumber": "QT-2023-018",
        "customer": {
            "_id": "c18",
            "firstName": "Margaret",
            "lastName": "Moore",
            "email": "margaret.moore@example.com",
            "companyName": "Aviato",
            "type": "prospect",
            "phone": "555-8740"
        },
        "total": 4759,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q19",
        "quoteNumber": "QT-2023-019",
        "customer": {
            "_id": "c19",
            "firstName": "Charles",
            "lastName": "Jackson",
            "email": "charles.jackson@example.com",
            "companyName": "Dunder Mifflin",
            "type": "customer",
            "phone": "555-6922"
        },
        "total": 10425,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q20",
        "quoteNumber": "QT-2023-020",
        "customer": {
            "_id": "c20",
            "firstName": "Sandra",
            "lastName": "Martin",
            "email": "sandra.martin@example.com",
            "companyName": "Wernham Hogg",
            "type": "churned",
            "phone": "555-7008"
        },
        "total": 4947,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q21",
        "quoteNumber": "QT-2023-021",
        "customer": {
            "_id": "c21",
            "firstName": "Christopher",
            "lastName": "Lee",
            "email": "christopher.lee@example.com",
            "companyName": "MomCorp",
            "type": "lead",
            "phone": "555-9788"
        },
        "total": 2348,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q22",
        "quoteNumber": "QT-2023-022",
        "customer": {
            "_id": "c22",
            "firstName": "Ashley",
            "lastName": "Perez",
            "email": "ashley.perez@example.com",
            "companyName": "Krusty Krab",
            "type": "prospect",
            "phone": "555-8830"
        },
        "total": 9061,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q23",
        "quoteNumber": "QT-2023-023",
        "customer": {
            "_id": "c23",
            "firstName": "Daniel",
            "lastName": "Thompson",
            "email": "daniel.thompson@example.com",
            "companyName": "Los Pollos",
            "type": "customer",
            "phone": "555-7679"
        },
        "total": 2258,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q24",
        "quoteNumber": "QT-2023-024",
        "customer": {
            "_id": "c24",
            "firstName": "Kimberly",
            "lastName": "White",
            "email": "kimberly.white@example.com",
            "companyName": "Vandelay",
            "type": "churned",
            "phone": "555-6880"
        },
        "total": 4527,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q25",
        "quoteNumber": "QT-2023-025",
        "customer": {
            "_id": "c25",
            "firstName": "Matthew",
            "lastName": "Harris",
            "email": "matthew.harris@example.com",
            "companyName": "Bluth Co",
            "type": "lead",
            "phone": "555-9790"
        },
        "total": 6795,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q26",
        "quoteNumber": "QT-2023-026",
        "customer": {
            "_id": "c26",
            "firstName": "Donna",
            "lastName": "Sanchez",
            "email": "donna.sanchez@example.com",
            "companyName": "Strickland",
            "type": "prospect",
            "phone": "555-7368"
        },
        "total": 7362,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q27",
        "quoteNumber": "QT-2023-027",
        "customer": {
            "_id": "c27",
            "firstName": "Anthony",
            "lastName": "Clark",
            "email": "anthony.clark@example.com",
            "companyName": "MacMillan",
            "type": "customer",
            "phone": "555-5104"
        },
        "total": 9238,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q28",
        "quoteNumber": "QT-2023-028",
        "customer": {
            "_id": "c28",
            "firstName": "Carol",
            "lastName": "Ramirez",
            "email": "carol.ramirez@example.com",
            "companyName": "Prestige",
            "type": "churned",
            "phone": "555-2177"
        },
        "total": 5666,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q29",
        "quoteNumber": "QT-2023-029",
        "customer": {
            "_id": "c29",
            "firstName": "Mark",
            "lastName": "Lewis",
            "email": "mark.lewis@example.com",
            "companyName": "Nakatomi",
            "type": "lead",
            "phone": "555-4365"
        },
        "total": 1954,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q30",
        "quoteNumber": "QT-2023-030",
        "customer": {
            "_id": "c30",
            "firstName": "Michelle",
            "lastName": "Robinson",
            "email": "michelle.robinson@example.com",
            "companyName": "Omni",
            "type": "prospect",
            "phone": "555-8654"
        },
        "total": 6447,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q31",
        "quoteNumber": "QT-2023-031",
        "customer": {
            "_id": "c31",
            "firstName": "John",
            "lastName": "Smith",
            "email": "john.smith@example.com",
            "companyName": "Acme Corp",
            "type": "customer",
            "phone": "555-9409"
        },
        "total": 810,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q32",
        "quoteNumber": "QT-2023-032",
        "customer": {
            "_id": "c32",
            "firstName": "Jane",
            "lastName": "Johnson",
            "email": "jane.johnson@example.com",
            "companyName": "Globex",
            "type": "churned",
            "phone": "555-4155"
        },
        "total": 9779,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q33",
        "quoteNumber": "QT-2023-033",
        "customer": {
            "_id": "c33",
            "firstName": "Michael",
            "lastName": "Williams",
            "email": "michael.williams@example.com",
            "companyName": "Initech",
            "type": "lead",
            "phone": "555-6251"
        },
        "total": 5044,
        "status": "sent",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q34",
        "quoteNumber": "QT-2023-034",
        "customer": {
            "_id": "c34",
            "firstName": "Emily",
            "lastName": "Brown",
            "email": "emily.brown@example.com",
            "companyName": "Soylent",
            "type": "prospect",
            "phone": "555-7072"
        },
        "total": 10377,
        "status": "accepted",
        "validUntil": "2026-07-10T05:40:31.774Z"
    },
    {
        "_id": "q35",
        "quoteNumber": "QT-2023-035",
        "customer": {
            "_id": "c35",
            "firstName": "David",
            "lastName": "Jones",
            "email": "david.jones@example.com",
            "companyName": "InGen",
            "type": "customer",
            "phone": "555-1923"
        },
        "total": 6959,
        "status": "draft",
        "validUntil": "2026-07-10T05:40:31.774Z"
    }
];

  dashboard.recentActivities = activities.slice(0, 5);

  return { user, dashboard, revenue, pipeline, contacts, deals, activities, plans, subscriptions, invoices, quotes };
};
