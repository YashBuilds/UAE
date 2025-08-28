import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../api/apiClient'; 
import toast from 'react-hot-toast';

// --- Tailor Management Thunks ---
export const getTailors = createAsyncThunk(
  'tailors/getTailors',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: switched from demoTailors to real API call
      const response = await apiClient.get('/users/tailors');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch tailors.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const addTailor = createAsyncThunk(
  'tailor/add',
  async (tailorData, { rejectWithValue }) => {
    try {
      // CHANGED: now fully using backend instead of mock
      const response = await apiClient.post('/users/tailors', tailorData);
      toast.success('Tailor added successfully!');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add tailor.';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateTailor = createAsyncThunk(
  'tailor/update',
  async ({ tailorId, updates }, { rejectWithValue }) => {
    try {
      // CHANGED: backend PATCH request
      const response = await apiClient.patch(`/users/tailors/${tailorId}`, updates);
      toast.success('Tailor updated successfully!');
      return response.data;
    } catch (error) {
      toast.error('Failed to update tailor.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const deleteTailor = createAsyncThunk(
  'tailor/delete',
  async (tailorId, { rejectWithValue }) => {
    try {
      // CHANGED: backend DELETE request
      await apiClient.delete(`/users/tailors/${tailorId}`);
      toast.success('Tailor deleted successfully!');
      return tailorId;
    } catch (error) {
      toast.error('Failed to delete tailor.');
      return rejectWithValue(error.response?.data);
    }
  }
);

// --- Order & Assignment Thunks ---
export const fetchUnassignedOrders = createAsyncThunk(
  'tailors/fetchUnassignedOrders',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: removed demoUnassignedOrders
      const response = await apiClient.get('/orders/unassigned');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch unassigned orders.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchAssignedWork = createAsyncThunk(
  'tailors/fetchAssignedWork',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: removed demoAssignedOrders
      const response = await apiClient.get('/orders/my-work');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch assigned work.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const assignOrder = createAsyncThunk(
  'tailors/assignOrder',
  async ({ orderId, tailorId }, { rejectWithValue }) => {
    try {
      // CHANGED: real backend call instead of demo dispatch
      const response = await apiClient.patch(`/orders/${orderId}/assign`, { tailorId });
      toast.success('Order assigned successfully!');
      return response.data;
    } catch (error) {
      toast.error('Failed to assign order.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      // CHANGED: backend call for updating status
      const response = await apiClient.patch(`/orders/${orderId}/status`, { status });
      toast.success('Order status updated!');
      return response.data;
    } catch (error) {
      toast.error('Failed to update order status.');
      return rejectWithValue(error.response?.data);
    }
  }
);

// --- Inventory Management Thunks ---
export const fetchInventory = createAsyncThunk(
  'inventory/fetch',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: connect to backend
      const response = await apiClient.get('/inventory');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch inventory.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateInventoryItem = createAsyncThunk(
  'inventory/update',
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      // CHANGED: backend update
      const response = await apiClient.patch(`/inventory/${itemId}`, { quantity });
      toast.success('Inventory updated!');
      return response.data;
    } catch (error) {
      toast.error('Failed to update inventory.');
      return rejectWithValue(error.response?.data);
    }
  }
);

// --- Production Management Thunks ---
export const fetchProductionLogs = createAsyncThunk(
  'production/fetchLogs',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: backend fetch
      const response = await apiClient.get('/production/logs');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch production logs.');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const logProduction = createAsyncThunk(
  'production/log',
  async ({ orderId, units, fabricUsed }, { rejectWithValue }) => {
    try {
      // CHANGED: backend log
      const response = await apiClient.post('/production/log', { orderId, units, fabricUsed });
      toast.success('Production logged!');
      return response.data;
    } catch (error) {
      toast.error('Failed to log production.');
      return rejectWithValue(error.response?.data);
    }
  }
);

// --- Statistics Thunk ---
export const fetchOrderStatistics = createAsyncThunk(
  'tailors/fetchOrderStatistics',
  async (_, { rejectWithValue }) => {
    try {
      // CHANGED: kept as backend call
      const response = await apiClient.get('/orders/statistics');
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch order statistics.');
      return rejectWithValue(error.response?.data);
    }
  }
);

// ===================================================================================
// --- SLICE DEFINITION ---
// ===================================================================================

const initialState = {
  tailors: [],
  unassignedOrders: [],
  assignedWork: [],
  inventory: [],
  productionLogs: [],
  statistics: null,
  loading: false,
  isLoadingStats: false,
  error: null,
};

const tailorSlice = createSlice({
  name: 'tailor',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get Tailors
      .addCase(getTailors.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getTailors.fulfilled, (state, action) => { state.loading = false; state.tailors = action.payload; })
      .addCase(getTailors.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Add Tailor
      .addCase(addTailor.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addTailor.fulfilled, (state, action) => {
        state.loading = false;
        state.tailors.push(action.payload);
      })
      .addCase(addTailor.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Update Tailor
      .addCase(updateTailor.fulfilled, (state, action) => {
        const idx = state.tailors.findIndex(t => t._id === action.payload._id);
        if (idx !== -1) state.tailors[idx] = action.payload;
      })

      // Delete Tailor
      .addCase(deleteTailor.fulfilled, (state, action) => {
        state.tailors = state.tailors.filter(t => t._id !== action.payload);
      })

      // Fetch Unassigned Orders
      .addCase(fetchUnassignedOrders.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUnassignedOrders.fulfilled, (state, action) => { state.loading = false; state.unassignedOrders = action.payload; })
      .addCase(fetchUnassignedOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Fetch Assigned Work
      .addCase(fetchAssignedWork.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAssignedWork.fulfilled, (state, action) => { state.loading = false; state.assignedWork = action.payload; })
      .addCase(fetchAssignedWork.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Assign Order
      .addCase(assignOrder.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(assignOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.assignedWork.push(action.payload);
      })
      .addCase(assignOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Update Order Status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.assignedWork.findIndex(o => o._id === action.payload._id);
        if (idx !== -1) state.assignedWork[idx] = action.payload;
      })

      // Fetch Inventory
      .addCase(fetchInventory.fulfilled, (state, action) => { state.inventory = action.payload; })
      .addCase(updateInventoryItem.fulfilled, (state, action) => {
        const idx = state.inventory.findIndex(i => i._id === action.payload._id);
        if (idx !== -1) state.inventory[idx] = action.payload;
      })

      // Production
      .addCase(fetchProductionLogs.fulfilled, (state, action) => { state.productionLogs = action.payload; })
      .addCase(logProduction.fulfilled, (state, action) => { state.productionLogs.push(action.payload); })

      // Statistics
      .addCase(fetchOrderStatistics.pending, (state) => { state.isLoadingStats = true; })
      .addCase(fetchOrderStatistics.fulfilled, (state, action) => {
        state.isLoadingStats = false;
        state.statistics = action.payload;
      })
      .addCase(fetchOrderStatistics.rejected, (state, action) => {
        state.isLoadingStats = false;
        state.error = action.payload;
      });
  },
});

export default tailorSlice.reducer;









// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import apiClient from '../../api/apiClient'; 
// import toast from 'react-hot-toast';

// const demoTailors = [
//     { _id: 'tailor_1', name: 'John Stitch' },
//     { _id: 'tailor_2', name: 'Jane Seam' },
//     { _id: 'tailor_3', name: 'Sam Weave' },
// ];

// const demoUnassignedOrders = [
//     { _id: 'order_unassigned_1', name: "Men's Heathered Linen-Blend Shirt", description: 'A sophisticated pop of color.', quantity: 5, customization: { name: 'JD', embroidery: 'Left Cuff' } },
//     { _id: 'order_unassigned_2', name: "Men's Crinkle Gauze Long-Sleeve Shirt", description: "Ultimate breezy comfort.",  quantity: 3, customization: { name: 'MW', embroidery: 'Pocket' } },
//     { _id: 'order_unassigned_3', name: "Men's Sand-Beige Embroidered Linen Shirt", description: 'A relaxed yet refined aesthetic.',  quantity: 8, customization: { name: 'None', embroidery: 'Collar' } },
//     { _id: 'order_unassigned_4', name: "Men's Linen Shirt & Trouser Set", description: "Relaxed sophistication.",  quantity: 2, customization: { name: 'OASIS', embroidery: 'None' } },
// ];

// const demoAssignedOrders = [
//     { _id: 'order_assigned_1', productName: "Men's Classic Linen Long-Sleeve Shirt", quantity: 2, status: 'In Progress', assignedTailor: demoTailors[0] },
//     { _id: 'order_assigned_2', productName: "Men's Emerald Green Linen-Blend Shirt", quantity: 1, status: 'Assigned', assignedTailor: demoTailors[1] },
//     { _id: 'order_assigned_3', productName: "Men's Terry Cloth Zip-Neck Polo Shirt", quantity: 4, status: 'Finished', assignedTailor: demoTailors[0] },
// ];

// // --- Tailor Management Thunks ---
// export const getTailors = createAsyncThunk('tailors/getTailors', async (_, { rejectWithValue }) => {
//     try {
//         // MOCK API CALL
//         return demoTailors;
//         // const response = await apiClient.get('/tailors/');
//         // return response.data;
//     } catch (error) {
//         toast.error('Failed to fetch tailors.');
//         return rejectWithValue(error.response?.data);
//     }
// });

// export const addTailor = createAsyncThunk(
//   'tailor/add',
//   async (tailorData, { rejectWithValue }) => {
//     try {
//       // Use the apiClient you already imported
//       const response = await apiClient.post('/tailors', tailorData); 
//       toast.success('Tailor added successfully!');
//       return response.data; // This will be the payload of the fulfilled action
//     } catch (error) {
//       const message = error.response?.data?.message || 'Failed to add tailor.';
//       toast.error(message);
//       return rejectWithValue(message);
//     }
//   }
// );

// export const updateTailor = createAsyncThunk(/* ... implementation ... */);
// export const deleteTailor = createAsyncThunk(/* ... implementation ... */);

// // --- Order & Assignment Thunks ---
// export const fetchUnassignedOrders = createAsyncThunk('tailors/fetchUnassignedOrders', async (_, { rejectWithValue }) => {
//     try {
//         await new Promise(resolve => setTimeout(resolve, 500));
//         return demoUnassignedOrders;
//         // const response = await apiClient.get('/orders/unassigned');
//         // return response.data;
//     } catch (error) {
//         toast.error('Failed to fetch unassigned orders.');
//         return rejectWithValue(error.response?.data);
//     }
// });

// export const fetchAssignedWork = createAsyncThunk('tailors/fetchAssignedWork', async (_, { rejectWithValue }) => {
//     try {
//         await new Promise(resolve => setTimeout(resolve, 500));
//         return demoAssignedOrders;
//         // const response = await apiClient.get('/orders/my-work');
//         // return response.data;
//     } catch (error) {
//         toast.error('Failed to fetch assigned work.');
//         return rejectWithValue(error.response?.data);
//     }
// });

// export const assignOrder = createAsyncThunk('tailors/assignOrder', async ({ orderId, tailorId }, { dispatch, rejectWithValue }) => {
//     try {
//         toast.success('Order assigned successfully! (Demo)');
//         // In a real app, you'd make an API call. Here we just refetch the demo data.
//         dispatch(fetchUnassignedOrders());
//         dispatch(fetchAssignedWork());
//         return { orderId, tailorId };
//     } catch (error) {
//         toast.error('Failed to assign order.');
//         return rejectWithValue(error.response?.data);
//     }
// });

// export const updateOrderStatus = createAsyncThunk(/* ... implementation ... */);

// // --- Inventory Management Thunks ---
// export const fetchInventory = createAsyncThunk(/* ... implementation ... */);
// export const updateInventoryItem = createAsyncThunk(/* ... implementation ... */);

// // --- Production Management Thunks ---
// export const fetchProductionLogs = createAsyncThunk(/* ... implementation ... */);
// export const logProduction = createAsyncThunk(/* ... implementation ... */);

// // --- Statistics Thunk ---
// export const fetchOrderStatistics = createAsyncThunk(
//     'tailors/fetchOrderStatistics',
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await apiClient.get('/orders/statistics');
//             return response.data;
//         } catch (error) {
//             toast.error('Failed to fetch order statistics.');
//             return rejectWithValue(error.response?.data);
//         }
//     }
// );


// // ===================================================================================
// // --- SLICE DEFINITION ---
// // ===================================================================================

// const initialState = {
//   tailors: [],
//   unassignedOrders: [],
//   assignedWork: [],
//   inventory: [],
//   productionLogs: [],
//   statistics: null,
//   loading: false,
//   isLoadingStats: false,
//   error: null,
// };

// const tailorSlice = createSlice({
//   name: 'tailor',
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       // Get Tailors
//       .addCase(getTailors.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(getTailors.fulfilled, (state, action) => { state.loading = false; state.tailors = action.payload; })
//       .addCase(getTailors.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      
//       // Add Tailor
//       .addCase(addTailor.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(addTailor.fulfilled, (state, action) => {
//         state.loading = false;
//         state.tailors.push(action.payload); // Add the new tailor to the state
//       })
//       .addCase(addTailor.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      
//       // Fetch Unassigned Orders
//       .addCase(fetchUnassignedOrders.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(fetchUnassignedOrders.fulfilled, (state, action) => { state.loading = false; state.unassignedOrders = action.payload; })
//       .addCase(fetchUnassignedOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      
//       // Fetch Assigned Work
//       .addCase(fetchAssignedWork.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(fetchAssignedWork.fulfilled, (state, action) => { state.loading = false; state.assignedWork = action.payload; })
//       .addCase(fetchAssignedWork.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      
//       // Assign Order
//       .addCase(assignOrder.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(assignOrder.fulfilled, (state) => { state.loading = false; })
//       .addCase(assignOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

//       // Fetch Order Statistics
//       .addCase(fetchOrderStatistics.pending, (state) => { state.isLoadingStats = true; })
//       .addCase(fetchOrderStatistics.fulfilled, (state, action) => {
//         state.isLoadingStats = false;
//         state.statistics = action.payload;
//       })
//       .addCase(fetchOrderStatistics.rejected, (state, action) => {
//         state.isLoadingStats = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default tailorSlice.reducer;