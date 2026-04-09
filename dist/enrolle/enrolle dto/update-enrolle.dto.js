"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEnrollmentDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_enrolle_dto_1 = require("./create-enrolle.dto");
class UpdateEnrollmentDto extends (0, mapped_types_1.PartialType)(create_enrolle_dto_1.CreateEnrollmentDto) {
}
exports.UpdateEnrollmentDto = UpdateEnrollmentDto;
//# sourceMappingURL=update-enrolle.dto.js.map