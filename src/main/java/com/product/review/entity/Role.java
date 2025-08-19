package com.product.review.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Role {

   

	@Id
//	@GeneratedValue(strategy=GenerationType.IDENTITY)
    private String roleName;
    private String roleDescription;

    public String getRoleName() {
        return roleName;
    }


	public void setRoleName(String roleName) {
        this.roleName = roleName;
    }

    public String getRoleDescription() {
        return roleDescription;
    }

    public void setRoleDescription(String roleDescription) {
        this.roleDescription = roleDescription;
    }
}