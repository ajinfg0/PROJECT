"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const user_controller_1 = require("./user/user.controller");
const user_service_1 = require("./user/user.service");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./user/user.entity");
const student_controller_1 = require("./student/student.controller");
const student_service_1 = require("./student/student.service");
const student_entity_1 = require("./student/student.entity");
const course_entity_1 = require("./course/course.entity");
const course_controller_1 = require("./course/course.controller");
const course_service_1 = require("./course/course.service");
const enrolle_entity_1 = require("./enrolle/enrolle.entity");
const enrolle_controller_1 = require("./enrolle/enrolle.controller");
const enrolle_service_1 = require("./enrolle/enrolle.service");
const fees_entity_1 = require("./fees/fees.entity");
const fees_contoller_1 = require("./fees/fees.contoller");
const fees_service_1 = require("./fees/fees.service");
const address_entity_1 = require("./address/address.entity");
const address_controller_1 = require("./address/address.controller");
const address_service_1 = require("./address/address.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST,
                port: Number(process.env.DB_PORT),
                username: process.env.DB_USERNAME,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                entities: [user_entity_1.User, student_entity_1.Student, course_entity_1.Course, enrolle_entity_1.Enrollment, fees_entity_1.Fees, address_entity_1.Address],
                synchronize: true,
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User]),
            typeorm_1.TypeOrmModule.forFeature([student_entity_1.Student]),
            typeorm_1.TypeOrmModule.forFeature([course_entity_1.Course]),
            typeorm_1.TypeOrmModule.forFeature([enrolle_entity_1.Enrollment]),
            typeorm_1.TypeOrmModule.forFeature([fees_entity_1.Fees]),
            typeorm_1.TypeOrmModule.forFeature([address_entity_1.Address]),
        ],
        controllers: [app_controller_1.AppController, user_controller_1.UserController, student_controller_1.StudentController, course_controller_1.CourseController, enrolle_controller_1.EnrollmentController, fees_contoller_1.FeesController, address_controller_1.AddressController],
        providers: [app_service_1.AppService, user_service_1.UserService, student_service_1.StudentService, course_service_1.CourseService, enrolle_service_1.EnrollmentService, fees_service_1.FeesService, address_service_1.AddressService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map