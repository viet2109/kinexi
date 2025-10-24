package com.kinexi.be.feature.user.enums;

public enum UserStatus {
    PENDING,        // vừa tạo, chưa verify email
    ACTIVE,         // hoạt động bình thường
    SUSPENDED,      // tạm khóa do vi phạm, có thể restore
    BANNED,         // banned vĩnh viễn
    DEACTIVATED     // user tự deactivate account
}

