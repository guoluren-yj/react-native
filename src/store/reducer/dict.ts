import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface DictState {
  fullDict: Recordable<API.Common.DictItem[]>;
}

export const UserSlice = createSlice({
  name: 'user',
  initialState: {
    fullDict: {
      'crm.leads.source': [
        {
          dataKey: '1',
          dataValue: '测1'
        },
        {
          dataKey: '2',
          dataValue: '测2'
        },
        {
          dataKey: '3',
          dataValue: '测3'
        },
        {
          dataKey: '4',
          dataValue: '测4'
        },
        {
          dataKey: '5',
          dataValue: '测5'
        },
        {
          dataKey: '6',
          dataValue: '测6'
        },
        {
          dataKey: '7',
          dataValue: '测7'
        }
      ],
      'crm.leads.status': [
        {
          dataKey: '1',
          dataValue: '测1'
        },
        {
          dataKey: '2',
          dataValue: '测2'
        },
        {
          dataKey: '3',
          dataValue: '测3'
        }
      ],
      'crm.roleType': [
        {
          dataKey: '1',
          dataValue: '测1'
        },
        {
          dataKey: '2',
          dataValue: '测2'
        },
        {
          dataKey: '3',
          dataValue: '测3'
        }
      ],
      'crm.taskStatus': [
        {
          dataKey: '1',
          dataValue: '测1'
        },
        {
          dataKey: '2',
          dataValue: '测2'
        },
        {
          dataKey: '3',
          dataValue: '测3'
        }
      ],
      'crm.followType': [
        {
          dataKey: '1',
          dataValue: '测1'
        },
        {
          dataKey: '2',
          dataValue: '测2'
        },
        {
          dataKey: '3',
          dataValue: '测3'
        }
      ]
    }
  } as DictState,
  reducers: {
    setFullDict: (state, action: PayloadAction<any>) => {
      state.fullDict = action.payload;
    }
  }
});

export const { setFullDict } = UserSlice.actions;

export default UserSlice.reducer;
