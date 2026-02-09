import * as React from "react";
import { Edit, SimpleForm, EditProps, TextInput } from "react-admin";

export const DeviceEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="description" multiline source="description" />
        <TextInput label="deviceName" source="deviceName" />
      </SimpleForm>
    </Edit>
  );
};
