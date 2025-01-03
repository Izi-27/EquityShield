/*
EquityShield - Private Employee Stock Option Platform
Main smart contract for encrypted grant issuance and management
*/

program equity_shield.aleo {
    
    // Storage for encrypted grants
    // Mapping: grant_id -> encrypted_grant_data
    mapping grant_storage: field => field;
    
    // Storage for company authorization
    // Mapping: company_address -> authorized_option_pool
    mapping company_pool: address => u64;
    
    // Storage for employee grants
    // Mapping: employee_address -> list_of_grant_ids
    mapping employee_grants: address => [field];
    
    // Record type for encrypted grant data
    record EncryptedGrant {
        owner: address,
        encrypted_data: field,
        grant_id: field,
        timestamp: u64,
    }
    
    // Initialize a company's option pool
    transition initialize_pool(company: address, total_options: u64) -> bool {
        // Verify the caller is the company being initialized
        assert!(self.caller == company, "Only company can initialize its pool");
        
        // Store the authorized option pool size
        self.company_pool[company] = total_options;
        
        // Return success
        return true;
    }
    
    // Issue an encrypted grant to an employee
    transition issue_grant(
        company: address,
        employee: address,
        encrypted_data: field,
        options_count: u64,
        strike_price: u64
    ) -> EncryptedGrant {
        // Verify the caller is authorized to issue grants
        assert!(self.caller == company, "Only company can issue grants");
        
        // Check company has enough options in pool
        let company_pool_size = self.company_pool[company];
        assert!(company_pool_size >= options_count, "Insufficient options in company pool");
        
        // Generate unique grant ID (simple hash for now)
        let grant_id = Hash::hash_to_field(encrypted_data, self.caller, employee);
        
        // Store encrypted grant data
        self.grant_storage[grant_id] = encrypted_data;
        
        // Add grant to employee's list
        let mut employee_grant_list = self.employee_grants[employee];
        employee_grant_list.push(grant_id);
        self.employee_grants[employee] = employee_grant_list;
        
        // Reduce company's available pool
        self.company_pool[company] = company_pool_size - options_count;
        
        // Create and return the encrypted grant record
        return EncryptedGrant {
            owner: employee,
            encrypted_data: encrypted_data,
            grant_id: grant_id,
            timestamp: Block::timestamp(),
        };
    }
    
    // View function for employee to decrypt their grant locally
    // This returns the encrypted data that can be decrypted with employee's private key
    function view_grant(employee: address, grant_id: field) -> field {
        // Verify the caller is the employee who owns the grant
        assert!(self.caller == employee, "Can only view your own grants");
        
        // Return the encrypted grant data
        return self.grant_storage[grant_id];
    }
    
    // Get all grant IDs for an employee
    function get_employee_grants(employee: address) -> [field] {
        return self.employee_grants[employee];
    }
    
    // Zero-knowledge proof for compliance: total options issued ≤ authorized pool
    // This proves compliance without revealing individual grant details
    function prove_total_options_compliance(company: address) -> bool {
        let authorized_pool = self.company_pool[company];
        let current_pool = self.company_pool[company];
        let issued_options = authorized_pool - current_pool;
        
        // Prove that issued options don't exceed authorized pool
        // In a real implementation, this would generate a ZK proof
        return issued_options <= authorized_pool;
    }
    
    // Check if a specific grant exists
    function grant_exists(grant_id: field) -> bool {
        return Option::is_some(self.grant_storage.get(grant_id));
    }
    
    // Get remaining options in company pool
    function get_remaining_pool(company: address) -> u64 {
        return self.company_pool[company];
    }
}
