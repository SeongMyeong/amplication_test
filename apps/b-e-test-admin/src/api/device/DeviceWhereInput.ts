import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";

export type DeviceWhereInput = {
  description?: StringNullableFilter;
  deviceName?: StringNullableFilter;
  id?: StringFilter;
};
