const events = [
  {
    evnt_id : 1,
    event_name : "Independence day",
    event_date : "15-08-2025",
    event_desc : "Indian Freedom Festival",
    time : "9:00AM IST",
  },

   {
    evnt_id : 2,
    event_name : "Raksha Bandhan ",
    event_date : "09-08-2025",
    event_desc : "Brother and Sister Festival",
    time : "9:00AM IST"
  },

    {
    evnt_id : 3,
    event_name : "Pongal",
    event_date : "14-01-2025",
    event_desc : "International Kite Festival",
    time : "9:00AM IST"
  },
  {
    evnt_id : 4,
    event_name : "Holi",
    event_date : "14-03-2025",
    event_desc : "Festival of Colors",
    time : "9:00AM IST"
  },
  {
    evnt_id : 5,
    event_name : "Rama Navami",
    event_date : "06-04-2025",
    event_desc : "Rama's birthday",
    time : "9:00AM IST"
  },
  {
    evnt_id : 6,
    event_name : "Eid al-Fitr",
    event_date : "04-21-2025",
    event_desc : "Ramadan",
    time : "9:00AM IST"
  },
  {
    evnt_id : 7,
    event_name : "Buddha Purnima",
    event_date : "12-05-2025",
    event_desc : "Buddha's birthday",
    time : "9:00AM IST"
  },
  {
    evnt_id : 8,
    event_name : "Radha Yatra",
    event_date : "27-06-2025",
    event_desc : "puri Radha Yatra",
    time : "9:00AM IST"
  },
  {
    evnt_id : 9,
    event_name : "Shoonya Festival",
    event_date : "14-02-2025 to 16-02-2025",
    event_desc : "Gathering of Yoga",
    time : "9:00AM IST"
  },
  {
    evnt_id : 10,
    event_name : "Ganesh Chaturthi",
    event_date : "27-08-2025",
    event_desc : "Ganesh puja",
    time : "9:00AM IST"
  },
  {
    evnt_id : 11,
    event_name : "onam",
    event_date : "04-08-2025",
    event_desc : "Kerala's Festival",
    time : "9:00AM IST"
  },
  {
    evnt_id : 12,
    event_name : "Navratri",
    event_date : "22-09-2025 to 01-10-2025",
    event_desc : "Goddess Of Durga",
    time : "9:00AM IST"
  },
  {
    evnt_id : 13,
    event_name : "Dussehra",
    event_date : "02-10-2025",
    event_desc : "Rama's victory over Ravana with Effigy burnings",
    time : "9:00AM IST"
  },
  {
    evnt_id : 14,
    event_name : "Diwali",
    event_date : "23-10-2025",
    event_desc : "Festival of Lights",
    time : "9:00AM IST"
  },
  {
    evnt_id : 15,
    event_name : "Guru Nanak Jayanti",
    event_date : "05-11-2025",
    event_desc : "Celebrating tha birth of Sikhism's first Guru",
    time : "9:00AM IST"
  },
  {
    evnt_id : 16,
    event_name : "Pushkar Camel Fair",
    event_date : "10-11-2025",
    event_desc : "Camel Fair",
    time : "9:00AM IST"
  },
  {
    evnt_id : 17,
    event_name : "Goa Carniva",
    event_date : "11-02-2025",
    event_desc : "Festival of parades,floats,dancing and music",
    time : "9:00AM IST"
  },
  

]


const months = [
  {
    id : "1",
    Month : 1,
    Name  : "January",
    days : "31",
  },
  {
    id : "2",
    Month : 2,
    Name  : "February",
    days : "28",
  },
  {
    id : "3",
    Month : 3,
    Name  : "March",
    days : "31",
  },
  {
    id : "4",
    Month : 4,
    Name  : "April",
    days : "30",
  },
  {
    id : "5",
    Month : 5,
    Name  : "May",
    days : "31",
  },
  {
    id : "6",
    Month : 6,
    Name  : "June",
    days : "30",
  },
  {
    id : "7",
    Month : 7,
    Name  : "July",
    days : "31",
  },
  {
    id : "8",
    Month : 8,
    Name  : "August",
    days : "31",
  },
  {
    id : "9",
    Month : 9,
    Name  : "September",
    days : "30",
  },
  {
    id : "10",
    Month : 10,
    Name  : "October",
    days : "31",
  },
  {
    id : "11",
    Month : 11,
    Name  : "November",
    days : "30",
  },
  {
    id : "12",
    Month : 12,
    Name  : "December",
    days : "31",
  }


]


const weeks = [
  {
    id : "1",
    week : 1,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "2",
    week : 2,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "3",
    week : 3,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "4",
    week : 4,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "5",
    week : 5,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "6",
    week : 6,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  {
    id : "7",
    week : 7,
    week_days : ["Monday" , "Tuesday", "wednesday", "Thursday" , "Friday" , "Saturday" , "Sunday"],
  },
  

]

const day = [
  {
  id : "1",  
  day_name :"Monday" ,
  day_title : "Mon",
  type : "Weekday",
  },
  {
  id : "2",  
  day_name :"Tuesday" ,
  day_title : "Tues",
  type : "Weekday",
  },
  {
  id : "3",  
  day_name :"Wednesday" ,
  day_title : "Wednes",
  type : "Weekday",
  },
  {
  id : "4",  
  day_name :"Thursday" ,
  day_title : "Thurs",
  type : "Weekday",
  },
  {
  id : "5",  
  day_name :"Friday" ,
  day_title : "Fri",
  type : "Weekday",
  },
  {
  id : "6",  
  day_name :"Saturday" ,
  day_title : "Satur",
  type : "Weekend",
  },
  {
  id : "7",  
  day_name :"Sunday" ,
  day_title : "Sun",
  type : "Weekend",
  },






   
]