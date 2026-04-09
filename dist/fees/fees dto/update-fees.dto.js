"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFeesDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_fees_dto_1 = require("./create-fees.dto");
class UpdateFeesDto extends (0, mapped_types_1.PartialType)(create_fees_dto_1.CreateFeesDto) {
}
exports.UpdateFeesDto = UpdateFeesDto;
//# sourceMappingURL=update-fees.dto.js.map