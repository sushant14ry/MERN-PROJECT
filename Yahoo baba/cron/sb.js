db.createCollection('student',{
 validator:{
   $jsonSchema:{
     title:'Student Object Validation',
     required:['name','age','course'],
     properties:{
       name:{
         bsonType:'string',
          description:'Name must be String and required'
       },
       age:{
         bsonType:'int',
         minimum:5,
         maximum:20,
         description:'Age must be 5-20 required'
       },
       Course:{
         bsonType:'string',
         enum:['BCA','Btech','BSC'],
         description:'Course must be one of the following Value'
       },
     }
    }
  }
})

====================================

db.student.insertOne({
 name:34,
 age:'25',
 course:'Btech'
})

=================

db.runCommand({
  collMod:'personal',
  validator:{
    $jsonSchema:{
      bsonType:'object',
      required:['name','age','married','dob','weight','kids','address'],
      properties:{
        name:{
          bsonType:'string',
          description:'Name must be a string and required'
        },
        age:{
          bsonType:'int',
          minimum:20,
          maximum:35,
          description:'Age must be a 30-35 required'
        },
        married:{
          bsonType:'bool',
          description:'Married must be boolean (true/false)'
        },
        dob:{
          bsonType:'date',
          description:'DOB must be an date'
        },
        weight:{
          bsonType:'double',
          description:'Weight must be a double'
        },
        kids:{
          bsonType:'int',
          description:'Int must be an Integer'
        },
        hobbies:{
          bsonType:'array',
          items:{
            bsonType:'string'
          },
          description:'Name must be a string and required'
        },
        address:{
          bsonType:'object',
          required:['street','city','zip'],
          properties:{
            street:{
              bsonType:'string',
              description:'Street must be a string'
            },
            city:{
              bsonType:'string',
              description:'City must be a string'
            },
            zip:{
              bsonType:'int',
              description:'Zip must be a Integer'
            }
          }
        }
      }
    }
  }
})

 



